import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";

export const sendEmail = async (mailOptions: Mail.Options) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    port: 465,
    secure: true,
    auth: {
      user: process.env.APP_EMAIL,
      pass: process.env.APP_PASSWORD,
    },
  });

  const info = await transporter.sendMail({
    from: `SocialMediaApp <${process.env.APP_EMAIL}>`,
    ...mailOptions,
  });
};

export const generateOTP = async () => {
  return Math.floor(Math.random() * 999999 - 100000 + 1) + 100000;
};
