"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { resetPassword } from "@/lib/actions/auth-reset";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, checkCircle2, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!token) {
            setStatus("error");
            setMessage("Invalid or missing token.");
            return;
        }

        if (password !== confirmPassword) {
            setStatus("error");
            setMessage("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setStatus("error");
            setMessage("Password must be at least 8 characters.");
            return;
        }

        setIsLoading(true);
        setStatus("idle");
        setMessage("");

        try {
            const result = await resetPassword(token, password);
            if (result.success) {
                setStatus("success");
                setMessage("Your password has been reset successfully.");
                setTimeout(() => router.push("/login"), 3000);
            } else {
                setStatus("error");
                setMessage(result.error || "Failed to reset password.");
            }
        } catch {
            setStatus("error");
            setMessage("An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="text-center space-y-4">
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                    Invalid Link. Missing token.
                </div>
                 <Link href="/forgot-password" className="text-sm text-zinc-400 hover:text-white underline">
                    Request a new link
                </Link>
            </div>
        );
    }

    if (status === "success") {
        return (
             <div className="text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20">
                     <div className="w-8 h-8 text-green-500 rounded-full border-2 border-green-500 flex items-center justify-center">
                         ✓
                     </div>
                </div>
                <h2 className="text-xl font-bold text-white">Password Reset!</h2>
                <p className="text-zinc-400 text-sm">You can now sign in with your new password.</p>
                <Link 
                  href="/login"
                  className="block w-full py-3 px-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all"
                >
                  Sign In Now
                </Link>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
             {status === "error" && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4" /> {message}
                </div>
              )}

            <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-zinc-500 font-semibold pl-1">New Password</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all text-white placeholder-zinc-600"
                      placeholder="••••••••"
                      minLength={8}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-zinc-500 font-semibold pl-1">Confirm Password</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all text-white placeholder-zinc-600"
                      placeholder="••••••••"
                      minLength={8}
                    />
                  </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all active:scale-[0.98] shadow-lg shadow-white/5 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Resetting...
                  </>
                ) : (
                  "Set New Password"
                )}
            </button>
        </form>
    );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-black">
       {/* Background */}
       <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-[420px] px-4">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5 }}
           className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl ring-1 ring-white/5"
        >
             <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 text-white mb-4 border border-white/10">
                  <Lock className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Reset Password</h1>
             </div>

             <Suspense fallback={<div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-white/50" /></div>}>
                <ResetPasswordForm />
             </Suspense>

             <div className="mt-6 pt-6 border-t border-white/10 text-center">
                 <Link href="/login" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back to Sign In
                </Link>
             </div>
        </motion.div>
      </div>
    </div>
  );
}
