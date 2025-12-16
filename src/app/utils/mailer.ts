import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",           // or use your provider
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,   // Your Gmail ID
    pass: process.env.EMAIL_PASS,   // App Password (not real password)
  },
});
