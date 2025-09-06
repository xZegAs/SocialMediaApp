import { EventEmitter } from "events";
import { generateOTP, sendEmail } from "../services/sendEmail";
import { verifyEmailTemplate } from "../services/templates/email.template";

export const eventEmitter = new EventEmitter();

eventEmitter.on("confirmEmail", async (data) => {
  const { email } = data;
  const otp = await generateOTP();
  await sendEmail({
    to: email,
    subject: "Confirm your email",
    html: verifyEmailTemplate(otp as unknown as string),
  });
});
