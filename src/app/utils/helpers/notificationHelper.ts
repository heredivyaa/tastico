import prisma from "@/lib/prisma";

interface NotificationPayload {
    userId: string;
    title: string;
    message: string;
}

export async function sendNotification({
    userId,
    title,
    message,
}: NotificationPayload) {
    try {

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
