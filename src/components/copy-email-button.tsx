"use client";

import { useEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

function copyWithFallback(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function scheduleReset() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, 1800);
  }

  async function handleCopy() {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        copied = copyWithFallback(email);
      }
    } catch {
      copied = copyWithFallback(email);
    }

    setStatus(copied ? "copied" : "failed");
    scheduleReset();
  }

  const label =
    status === "copied"
      ? "Copied email"
      : status === "failed"
        ? `Copy failed (${email})`
        : `Copy ${email}`;

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="type-small inline-flex cursor-pointer items-center justify-center rounded-md border border-moss px-5 py-3 font-medium text-bone transition-colors hover:bg-pine"
      >
        {label}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${email} copied to clipboard`
          : status === "failed"
            ? `Unable to copy ${email}`
            : ""}
      </span>
    </>
  );
}
