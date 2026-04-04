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
        const name = (form.get("name") as string)?.trim();
        const email = (form.get("email") as string)?.toLowerCase().trim();
        const phone = (form.get("phone") as string)?.trim();
        const password = form.get("password") as string;

        const yearsOfExperience = Number(form.get("yearsOfExperience")) || 0;
        const expertise = (form.get("expertise") as string) || "";
        
        let serviceCategories: ServiceCategory[] = [];
        try {
            serviceCategories = JSON.parse(form.get("serviceCategories") as string || "[]");
        } catch (e) {
            return NextResponse.json({ success: false, message: "Invalid service categories format" }, { status: 400 });
        }

        const skillDetail = (form.get("skillDetail") as string) || "";

        const line1 = (form.get("line1") as string) || "";
        const pinCode = Number(form.get("pinCode")) || 0;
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

        // Validate mandatory file existence and size
        if (!(aadhaarFront instanceof File) || aadhaarFront.size === 0) {
            return NextResponse.json({ success: false, message: "Aadhaar Front image is missing or empty" }, { status: 400 });
        }
        if (!(aadhaarBack instanceof File) || aadhaarBack.size === 0) {
            return NextResponse.json({ success: false, message: "Aadhaar Back image is missing or empty" }, { status: 400 });
        }
        if (!(idProof instanceof File) || idProof.size === 0) {
            return NextResponse.json({ success: false, message: "ID Proof / Certificate is missing or empty" }, { status: 400 });
        }

        if (serviceCategories.length === 0) {
            return NextResponse.json({ success: false, message: "Please select at least one service category" }, { status: 400 });
        }

        // Check existing
        const existing = await prisma.user.findFirst({
            where: { OR: [{ email }, { phone }] },
            include: { 
                partnerProfile: { 
                    include: { 
                        partnerRegistration: {
                            include: { payment: true }
                        } 
                    } 
                } 
            }
        });

        if (existing) {
            // Case 1: Unverified Email
            if (!existing.isEmailVerified) {
                // Resend OTP
                const otp = generateOTP();
                await prisma.oTP.upsert({
                    where: { email: existing.email },
                    update: { otp, createdAt: new Date() },
                    create: { email: existing.email, otp },
                });

                // Send OTP Email
                await transporter.sendMail({
                    to: existing.email,
                    subject: "Verify your Partner Account - TASTICO",
                    html: `
                        <div style="font-family: Arial, sans-serif; padding: 20px;">
                          <h2>Welcome back to TASTICO, ${existing.name}!</h2>
                          <p>You have already started your registration. Please use this new OTP to verify your email:</p>
                          <h1 style="color: #800020; letter-spacing: 5px;">${otp}</h1>
                          <p>This OTP is valid for 10 minutes. Please complete your registration.</p>
                        </div>
                    `,
                });

                return NextResponse.json({
                    success: true,
                    message: "Account exists but email is not verified. A new OTP has been sent.",
                    action: "VERIFY_EMAIL",
                    data: { email: existing.email }
                });
            }

            // Case 2: Verified but Payment Pending
            const hasPaid = existing.partnerProfile?.partnerRegistration?.payment?.status === "COMPLETED";
            if (!hasPaid) {
                return NextResponse.json({
                    success: true,
                    message: "Email verified but payment is pending. Please complete the registration fee.",
                    action: "PAYMENT_PENDING",
                    data: { email: existing.email }
                });
            }

            // Case 3: Fully registered
            return NextResponse.json({ 
                success: false, 
                message: "Email or Phone already registered, verified, and paid." 
            }, { status: 400 });
        }

        // 3. HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. UPLOAD IMAGES
        const isValidFile = (f: any): f is File => f instanceof File && f.size > 0;

        const [frontUpload, backUpload, profileUpload, certUpload] = await Promise.all([
            uploadImage(aadhaarFront),
            uploadImage(aadhaarBack),
            isValidFile(profilePicture) ? uploadImage(profilePicture) : null,
            uploadImage(idProof),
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
                    role: "CUSTOMER", // Start as CUSTOMER until approved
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
                    skills: serviceCategories.length > 0 ? [{
                        category: serviceCategories[0],
                        detail: skillDetail,
                    }] : [],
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
