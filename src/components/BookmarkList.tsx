"use client";

import { createClient } from "@/lib/supabase/client";
import type { Bookmark } from "@/types/database";
import { useEffect, useState } from "react";

export default function BookmarkList({ userId }: { userId: string }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    // Fetch initial bookmarks
    async function fetchBookmarks() {
      try {
        const { data, error } = await supabase
          .from("bookmarks")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setBookmarks(data || []);
      } catch (error) {
        console.error("Error fetching bookmarks:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchBookmarks();

    // Set up polling as a fallback (every 2 seconds)
    const pollInterval = setInterval(() => {
      fetchBookmarks();
    }, 2000);

    // Set up real-time subscription
    const channel = supabase
      .channel("bookmarks-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          console.log("Real-time event received:", payload.eventType, payload);

          if (payload.eventType === "INSERT") {
            const newBookmark = payload.new as Bookmark;
            setBookmarks((current) => {
              // Prevent duplicates
              if (current.some((b) => b.id === newBookmark.id)) {
                return current;
              }
              return [newBookmark, ...current];
            });
          } else if (payload.eventType === "DELETE") {
            setBookmarks((current) =>
              current.filter((bookmark) => bookmark.id !== payload.old.id),
            );
          } else if (payload.eventType === "UPDATE") {
            setBookmarks((current) =>
              current.map((bookmark) =>
                bookmark.id === payload.new.id
                  ? (payload.new as Bookmark)
                  : bookmark,
              ),
            );
          }
        },
      )
      .subscribe();

    // Cleanup subscription and polling
    return () => {
      clearInterval(pollInterval);
      supabase.removeChannel(channel);
    };
  }, [userId]);

  async function deleteBookmark(id: string) {
    const supabase = createClient();

    // Optimistically remove from UI immediately
    setBookmarks((current) => current.filter((bookmark) => bookmark.id !== id));

    try {
      const { error } = await supabase
        .from("bookmarks")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);

      if (error) throw error;
      console.log("Bookmark deleted successfully");
    } catch (error) {
      console.error("Error deleting bookmark:", error);
      alert("Failed to delete bookmark. Please try again.");
    }
  }

  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace("www.", "");
    } catch {
      return url;
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center gap-3 text-[#734d99]">
          <svg className="w-6 h-6 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="font-medium">Loading bookmarks...</span>
        </div>
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#8f33eb]/10 mb-4">
          <svg className="w-8 h-8 text-[#8f33eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[#140e1b] mb-2">No bookmarks yet</h3>
        <p className="text-[#734d99] font-medium">Start saving your favorite links above!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          className="bg-white/70 backdrop-blur-xl border border-white p-5 rounded-3xl hover:shadow-2xl hover:shadow-[#8f33eb]/10 transition-all group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-[#8f33eb]/5">
              <svg className="w-6 h-6 text-[#8f33eb]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => deleteBookmark(bookmark.id)}
                className="w-8 h-8 rounded-full bg-white/70 backdrop-blur-xl border border-white flex items-center justify-center text-[#734d99] hover:bg-red-500 hover:text-white transition-all"
                title="Delete bookmark"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <h4 className="font-bold text-lg mb-1 truncate text-[#140e1b]">{bookmark.title}</h4>
          <p className="text-sm text-[#734d99] mb-1 truncate font-medium">{getDomain(bookmark.url)}</p>
          <p className="text-xs text-[#734d99]/60 mb-4">{getTimeAgo(bookmark.created_at)}</p>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#8f33eb]/5">
            <span className="px-3 py-1 rounded-full bg-[#8f33eb]/10 text-[#8f33eb] text-[10px] font-bold uppercase tracking-wider">
              Saved
            </span>
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8f33eb] font-bold text-sm flex items-center gap-1 hover:underline"
            >
              Visit Site
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      ))}

      {/* Add New Bookmark Card */}
      <div className="bg-white/40 backdrop-blur-xl border-2 border-dashed border-white/40 p-5 rounded-3xl flex flex-col items-center justify-center gap-3 min-h-[220px] hover:border-[#8f33eb]/40 hover:bg-white/60 transition-all group cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-[#8f33eb]/5 flex items-center justify-center text-[#8f33eb]/40 group-hover:text-[#8f33eb] transition-colors">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <p className="font-bold text-[#734d99]/50 group-hover:text-[#8f33eb]/70 transition-colors">Add New Bookmark</p>
      </div>
    </div>
  );
}