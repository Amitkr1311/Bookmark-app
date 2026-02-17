"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

export default function AddBookmarkForm({ userId }: { userId: string }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !url.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("Inserting bookmark:", {
        userId,
        title: title.trim(),
        url: url.trim(),
      });

      const { data, error } = await supabase
        .from("bookmarks")
        .insert({
          user_id: userId,
          title: title.trim(),
          url: url.trim(),
        })
        .select();

      if (error) throw error;

      console.log("Bookmark inserted successfully:", data);

      // Clear form
      setTitle("");
      setUrl("");
    } catch (error) {
      console.error("Error adding bookmark:", error);
      alert("Failed to add bookmark. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 items-end">
      <div className="flex-1 min-w-[300px] space-y-2">
        <label 
          htmlFor="title" 
          className="text-sm font-bold text-[#734d99] px-2"
        >
          Bookmark Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="My Awesome Website"
          className="w-full h-14 px-6 rounded-2xl bg-white/50 border border-[#8f33eb]/10 focus:border-[#8f33eb] focus:ring-4 focus:ring-[#8f33eb]/10 transition-all text-[#140e1b] placeholder:text-[#734d99]/50 font-medium"
          disabled={isSubmitting}
        />
      </div>
      
      <div className="flex-1 min-w-[300px] space-y-2">
        <label 
          htmlFor="url" 
          className="text-sm font-bold text-[#734d99] px-2"
        >
          Bookmark URL
        </label>
        <input
          id="url"
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="w-full h-14 px-6 rounded-2xl bg-white/50 border border-[#8f33eb]/10 focus:border-[#8f33eb] focus:ring-4 focus:ring-[#8f33eb]/10 transition-all text-[#140e1b] placeholder:text-[#734d99]/50 font-medium"
          disabled={isSubmitting}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-14 px-8 rounded-full text-white font-bold flex items-center gap-2 shadow-lg shadow-[#8f33eb]/30 hover:scale-[1.02] transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 bg-gradient-to-br from-[#8f33eb] to-[#c188ff]"
      >
        {isSubmitting ? (
          <>
            <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Saving...</span>
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Save Bookmark</span>
          </>
        )}
      </button>
    </form>
  );
}
