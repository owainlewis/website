"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="type-small inline-flex cursor-pointer items-center justify-center rounded-md border border-moss px-5 py-3 font-medium text-bone transition-colors hover:bg-pine"
    >
      {copied ? "Copied email" : `Copy ${email}`}
    </button>
  );
}
