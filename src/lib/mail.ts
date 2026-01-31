import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const domain = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetLink = `${domain}/reset-password?token=${token}`;

  // Fallback for development if no key is configured
  if (!process.env.RESEND_API_KEY) {
    console.log("\n========================================================");
    console.log("⚠️ NO RESEND_API_KEY FOUND - MOCKING EMAIL");
    console.log(`📧 User: ${email}`);
    console.log(`🔗 Link: ${resetLink}`);
    console.log("========================================================\n");
    return { success: true, mocked: true };
  }

  try {
    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    
    await resend.emails.send({
      from: fromEmail, 
      to: email, // Note: In Resend 'Test Mode', you can ONLY send to 'htmlounas@gmail.com' (your verified address)
      subject: "Reset your SGMHA password",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Reset Your Password</h2>
          <p>We received a request to reset the password for your SGMHA account.</p>
          <p>Click the button below to set a new password:</p>
          <a href="${resetLink}" style="display: inline-block; background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
          <p style="margin-top: 24px; font-size: 14px; color: #666;">
            If you didn't ask for this, you can safely ignore this email.
            <br>
            This link expires in 1 hour.
          </p>
        </div>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to send email via Resend:", error);
    // Don't block the flow, but log the error. 
    // In dev, fallback to console log so developer isn't stuck.
    if (process.env.NODE_ENV === 'development') {
        console.log("Fallback Link:", resetLink);
    }
    return { success: false, error };
  }
};
