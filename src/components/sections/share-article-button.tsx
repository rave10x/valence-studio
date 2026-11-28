"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareArticleButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#151715] px-4 text-xs font-medium text-[#F5F5EF] transition-colors hover:border-[#C5F36B] hover:text-[#C5F36B]"
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-[#C5F36B]" />
          <span className="text-[#C5F36B]">Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="size-3.5 text-[#999D97]" />
          <span>Share Article</span>
        </>
      )}
    </button>
  );
}
