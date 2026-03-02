import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { uploadImage } from "@/app/utils/uploader";
import { handlePrismaError } from "@/app/utils/helpers/handlePrismaError";
import { transporter } from "@/app/utils/mailer";
import { ServiceCategory } from "@prisma/client";

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: Request) {
    try {
        const form = await req.formData();

        // 1. EXTRACT DATA
        const name = form.get("name") as string;
        const email = form.get("email") as string;
        const phone = form.get("phone") as string;
        const password = form.get("password") as string;

        const yearsOfExperience = Number(form.get("yearsOfExperience"));
        const expertise = form.get("expertise") as string;
        const serviceCategories = JSON.parse(form.get("serviceCategories") as string) as ServiceCategory[];
        const skillDetail = form.get("skillDetail") as string;

        const line1 = form.get("line1") as string;
        const pinCode = Number(form.get("pinCode"));
        const cityId = form.get("cityId") as string;

        const aadhaarNumber = form.get("aadhaarNumber") as string;
        const panNumber = form.get("panNumber") as string;
        const bankAccountNumber = form.get("bankAccountNumber") as string;
        const ifscCode = form.get("ifscCode") as string;
        const upiId = form.get("upiId") as string;

        const aadhaarFront = form.get("aadhaarFront") as File | null;
        const aadhaarBack = form.get("aadhaarBack") as File | null;
        const profilePicture = form.get("profilePicture") as File | null;
        const idProof = form.get("idProof") as File | null;

        // 2. VALIDATION
        if (!email || !phone || !password || !aadhaarFront || !aadhaarBack || !idProof) {
            return NextResponse.json({ success: false, message: "Missing required fields or documents" }, { status: 400 });
        }

        // Check existing
        const existing = await prisma.user.findFirst({
            where: { OR: [{ email }, { phone }] }
        });
        if (existing) {
            return NextResponse.json({ success: false, message: "Email or Phone already registered" }, { status: 400 });
        }

        // 3. HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. UPLOAD IMAGES
        const [frontUpload, backUpload, profileUpload, certUpload] = await Promise.all([
            uploadImage(aadhaarFront),
            uploadImage(aadhaarBack),
            profilePicture ? uploadImage(profilePicture) : null,
            idProof ? uploadImage(idProof) : null,
        ]);

        // 5. DATABASE TRANSACTION
        const result = await prisma.$transaction(async (tx) => {
            // Create Image records sequentially to be safe with transactions
            const imgFront = await tx.image.create({ data: frontUpload });
            const imgBack = await tx.image.create({ data: backUpload });
            const imgProfile = profileUpload ? await tx.image.create({ data: profileUpload }) : null;
            const imgCert = certUpload ? await tx.image.create({ data: certUpload }) : null;

            // Create User
            const user = await tx.user.create({
                data: {
                    name,
                    email,
                    phone,
                    password: hashedPassword,
                    role: "PARTNER",
                    userImageId: imgProfile?.id,
                    isEmailVerified: false,
                },
            });

            // Create Partner Profile
            const profile = await tx.partnerProfile.create({
                data: {
                    userId: user.id,
                    yearsOfExperience,
                    expertise,
                    serviceCategories,
                    addresses: [{
                        type: "CURRENT",
                        line1,
                        pinCode,
                        cityId,
                    }],
                    skills: [{
                        category: serviceCategories[0],
                        detail: skillDetail,
                    }],
                },
            });

            // Create Documents
            await tx.partnerDocuments.create({
                data: {
                    profileId: profile.id,
                    aadhaarFrontId: imgFront.id,
                    aadhaarBackId: imgBack.id,
                    certificationImageId: imgCert?.id,
                    aadhaarNumber,
                    panNumber,
                    bankAccountNumber,
                    ifscCode,
                    upiId,
                },
            });

            // Create Registration Fee pending record
            await tx.partnerRegistration.create({
                data: {
                    profileId: profile.id,
                    isPartnerApproved: false
                }
            });

            // Generate OTP
            const otp = generateOTP();
            await tx.oTP.upsert({
                where: { email },
                update: { otp, createdAt: new Date() },
                create: { email, otp },
            });

            return { user, otp };
        }, {
            maxWait: 10000, // 10s wait for connection
            timeout: 20000,  // 20s for the whole transaction
        });

        // 6. SEND OTP EMAIL
        await transporter.sendMail({
            to: email,
            subject: "Verify your Partner Account - TASTICO",
            html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Welcome to TASTICO, ${name}!</h2>
          <p>Please use the following OTP to verify your partner registration:</p>
          <h1 style="color: #800020; letter-spacing: 5px;">${result.otp}</h1>
          <p>This OTP is valid for 10 minutes.</p>
        </div>
      `,
        });

        return NextResponse.json({
            success: true,
            message: "Partner account registered. Please verify OTP.",
            data: { email }
        });

    } catch (error) {
        return handlePrismaError(error, "Partner Bulk Registration");
    }
}
