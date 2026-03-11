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
            const emailHtml = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        body {
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                            line-height: 1.6;
                            color: #333;
                            margin: 0;
                            padding: 0;
                            background-color: #f9f9f9;
                        }
                        .container {
                            max-width: 600px;
                            margin: 20px auto;
                            background: #ffffff;
                            border-radius: 12px;
                            overflow: hidden;
                            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
                            border: 1px solid #e1e1e1;
                        }
                        .header {
                            background-color: #ffffff;
                            padding: 30px;
                            text-align: center;
                            border-bottom: 1px solid #f0f0f0;
                        }
                        .logo {
                            max-width: 180px;
                            height: auto;
                        }
                        .content {
                            padding: 40px 30px;
                        }
                        .title {
                            color: #800020;
                            font-size: 24px;
                            font-weight: 700;
                            margin-bottom: 20px;
                        }
                        .message {
                            font-size: 16px;
                            color: #555;
                            margin-bottom: 30px;
                        }
                        .footer {
                            background-color: #f8f8f8;
                            padding: 20px;
                            text-align: center;
                            font-size: 12px;
                            color: #999;
                        }
                        .brand-color {
                            color: #800020;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <img src="${process.env.NEXT_PUBLIC_BASE_URL || ''}/tasticologo.png" alt="TASTICO" class="logo">
                        </div>
                        <div class="content">
                            <h1 class="title">${title}</h1>
                            <div class="message">
                                ${message.replace(/\n/g, '<br>')}
                            </div>
                        </div>
                        <div class="footer">
                            <p>&copy; ${new Date().getFullYear()} <span class="brand-color">TASTICO</span>. All rights reserved.</p>
                            <p>Premium Staffing & Service Platform</p>
                        </div>
                    </div>
                </body>
                </html>
            `;

            await transporter.sendMail({
                to: email,
                subject: title,
                html: emailHtml,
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
