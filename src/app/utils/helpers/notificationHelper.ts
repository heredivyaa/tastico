import prisma from "@/lib/prisma";
import { transporter } from "@/app/utils/mailer";

interface NotificationPayload {
    userId: string;
    title: string;
    message: string;
    email:string
}

export async function sendNotification({
    userId,
    title,
    message,
    email
}: NotificationPayload) {
    try {

        if(email){
            await transporter.sendMail({
                to: email,
                subject: title,
                html: `
                    <h1>${title}</h1>
                    <p>${message}</p>
                `,
              });
        }

        return prisma.notification.create({
            data: {
                userId,
                title,
                message,
            },
        });


    } catch (error) {
        console.error("Error sending notification:", error);
        throw error;
    }
}
