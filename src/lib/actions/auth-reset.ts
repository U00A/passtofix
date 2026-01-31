"use server";

import prisma from "@/lib/prisma";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import { sendPasswordResetEmail } from "@/lib/mail";

export async function requestPasswordReset(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Always return success to prevent enumeration
    if (!user) {
      return { success: true, message: "If an account exists, a reset link has been sent." };
    }

    // Generate token
    const token = uuidv4();
    const expires = new Date(new Date().getTime() + 3600 * 1000); // 1 hour expiration

    // Cleanup existing tokens
    await prisma.verificationToken.deleteMany({
      where: { identifier: email },
    });

    // Create new token
    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires,
      },
    });

    // Send Email via Resend (or mock if no key)
    await sendPasswordResetEmail(email, token);

    return { success: true, message: "If an account exists, a reset link has been sent." };
  } catch (error) {
    console.error("Reset request error:", error);
    return { success: false, error: "Failed to process request." };
  }
}

export async function resetPassword(token: string, newPassword: string) {
  try {
    const existingToken = await prisma.verificationToken.findUnique({
      where: { token },
    });

    if (!existingToken) {
      return { success: false, error: "Invalid or expired token." };
    }

    if (new Date() > existingToken.expires) {
      await prisma.verificationToken.delete({ where: { token } });
      return { success: false, error: "Token has expired." };
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update User
    await prisma.user.update({
      where: { email: existingToken.identifier },
      data: { password: hashedPassword },
    });

    // Delete Token
    await prisma.verificationToken.delete({
      where: { token },
    });

    return { success: true, message: "Password reset successfully." };
  } catch (error) {
    console.error("Password reset error:", error);
    return { success: false, error: "Failed to reset password." };
  }
}
