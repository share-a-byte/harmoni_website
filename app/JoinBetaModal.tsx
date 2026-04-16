"use client";

import { useState } from "react";
import { supabase } from "./supabaseClient";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600"], style: ["italic", "normal"] });

interface JoinBetaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function JoinBetaModal({ isOpen, onClose }: JoinBetaModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waitlistNumber, setWaitlistNumber] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
         throw new Error("Supabase is not configured yet. Please check .env.local");
      }

      const { data, error: submitError } = await supabase
        .from("waitlist")
        .insert([{ name, email }])
        .select("id")
        .single();

      if (submitError) {
         if (submitError.code === '23505' || submitError.message?.includes('duplicate key')) {
             throw new Error("This email is already on the waitlist!");
         }
         throw submitError;
      }

      setWaitlistNumber(data?.id || Math.floor(Math.random() * 900) + 100);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Background Blur Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-300 rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6 flex justify-center">
          <img src="/logo.png" className="h-10 object-contain drop-shadow-md opacity-90" alt="Harmoni Logo" />
        </div>
        
        <h2 className={`mb-8 text-center text-4xl sm:text-5xl text-white drop-shadow-sm ${playfair.className} italic font-medium tracking-tight`}>
          Join the Beta
        </h2>

        {waitlistNumber !== null ? (
          <div className="flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-3xl bg-white/10 p-6 text-center border border-white/20 backdrop-blur-md">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-400/20 text-green-300 shadow-[0_0_20px_rgba(74,222,128,0.2)]">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="mb-2 text-2xl font-light tracking-wide text-white">You're in!</h2>
            <p className="text-white font-light text-lg">
              You are <span className="text-pink-300 font-medium text-2xl">#{waitlistNumber}</span> on the waitlist.
            </p>
            <p className="mt-3 text-sm font-light text-white/70">
              Keep an eye on your inbox, {name.split(' ')[0]}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder-white/60 shadow-inner backdrop-blur-sm transition-all focus:border-white/50 focus:bg-white/20 focus:outline-none focus:ring-1 focus:ring-white/50 font-light"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email Address</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white placeholder-white/60 shadow-inner backdrop-blur-sm transition-all focus:border-white/50 focus:bg-white/20 focus:outline-none focus:ring-1 focus:ring-white/50 font-light"
              />
            </div>

            {error && (
              <p className="text-sm text-red-200 bg-red-900/30 p-3 rounded-xl border border-red-500/20 text-center font-light">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative flex w-full justify-center overflow-hidden rounded-2xl bg-white/90 px-5 py-4 text-sm font-medium text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 disabled:hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <span className="relative z-10 flex items-center gap-2 tracking-wide">
                {isSubmitting ? (
                   <>
                     <svg className="h-5 w-5 animate-spin text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                     Joining...
                   </>
                ) : (
                  "Join Waitlist"
                )}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
