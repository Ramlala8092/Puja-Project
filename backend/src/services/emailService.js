import nodemailer from "nodemailer";

/**
 * Sends the password reset email.
 *
 * Returns `false` (instead of throwing) when SMTP is not configured, so the
 * development flow can log the reset link instead. In production you must set
 * SMTP_HOST/SMTP_USER/SMTP_PASS.
 */
export async function sendPasswordResetEmail({ user, resetUrl }) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM || "PujaGuide <no-reply@pujaguide.app>",
    to: user.email,
    subject: "Reset your PujaGuide password",
    text: `Namaste ${user.name},\n\nUse this link to reset your PujaGuide password. It is valid for 30 minutes:\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
    html: `
      <div style="font-family:system-ui,sans-serif;max-width:520px;margin:auto;padding:24px;border:1px solid #fed7aa;border-radius:16px">
        <h2 style="color:#c2410c;margin:0 0 8px">PujaGuide</h2>
        <p>Namaste ${user.name},</p>
        <p>Use the button below to reset your password. The link is valid for 30 minutes.</p>
        <p style="margin:24px 0">
          <a href="${resetUrl}" style="background:#ea580c;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:600">Reset password</a>
        </p>
        <p style="color:#64748b;font-size:13px">If you did not request this, you can safely ignore this email.</p>
      </div>
    `,
  });

  return true;
}
