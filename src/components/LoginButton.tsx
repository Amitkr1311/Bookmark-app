"use client";

import { createClient } from "@/lib/supabase/client";

export default function LoginButton() {
  const supabase = createClient();

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Error logging in:", error);
      alert("Failed to log in. Please try again.");
    }
  };

  return (
    <button
      onClick={handleLogin}
      className="cursor-pointer bg-[#8f33eb] text-white px-8 py-3 rounded-full text-sm font-bold shadow-lg shadow-[#8f33eb]/25 hover:scale-105 transition-transform active:scale-95"
    >
      Get Started
    </button>
  );
}
