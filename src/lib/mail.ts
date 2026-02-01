import nodemailer from 'nodemailer';

const domain = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// Configure Nodemailer with Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS?.replace(/\s/g, ''), // Handles spaces if copied directly
  },
});

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetLink = `${domain}/reset-password?token=${token}`;
  const senderName = process.env.GMAIL_SENDER_NAME || "SGMHA Security";

  // Check if Gmail credentials are set
  if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
    console.log("\n========================================================");
    console.log("⚠️ GMAIL CREDENTIALS MISSING - MOCKING EMAIL");
    console.log(`📧 To: ${email}`);
    console.log(`🔗 Link: ${resetLink}`);
    console.log("========================================================\n");
    return { success: true, mocked: true };
  }

  try {
    const info = await transporter.sendMail({
      from: `"${senderName}" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "Reset your SGMHA password",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <h2 style="color: #000;">Reset Your Password</h2>
          <p>We received a request to reset the password for your SGMHA account.</p>
          <p>Click the button below to set a new password:</p>
          <div style="margin: 24px 0;">
            <a href="${resetLink}" style="display: inline-block; background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
          </div>
          <p style="margin-top: 24px; font-size: 14px; color: #666;">
            If you didn't ask for this, you can safely ignore this email.
            <br>
            This link expires in 1 hour.
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
          <p style="font-size: 12px; color: #999;">
            Sent by SGMHA Platform via Gmail SMTP
          </p>
        </div>
      `,
    });

    console.log(`✅ Email sent via Gmail: ${info.messageId}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Failed to send email via Gmail:", error);
    
    // In strict development, log the link as fallback if email fails
    if (process.env.NODE_ENV === 'development') {
        console.log("⚠️ FALLBACK LINK (Email Failed):", resetLink);
    }
    
    return { success: false, error };
  }
};
