"use client";

import { useState } from "react";

export function CopySkillButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
        copied
          ? "bg-green-500 text-white"
          : "bg-shrimp-500 text-white hover:bg-shrimp-600"
      }`}
    >
      {copied ? "已复制" : "复制"}
    </button>
  );
}
