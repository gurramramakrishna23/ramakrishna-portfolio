"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

interface CopyEmailButtonProps {
  email: string;
  compact?: boolean;
}

export function CopyEmailButton({ email, compact = false }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard permissions are blocked
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={compact ? "btn-ghost btn-compact" : "btn-secondary"}
      aria-live="polite"
    >
      {copied ? (
        <>
          <CheckIcon className="icon-xs accent-text" />
          <span>Copied email</span>
        </>
      ) : (
        <>
          <CopyIcon className="icon-xs" />
          <span>{compact ? "Copy" : "Copy Email"}</span>
        </>
      )}
    </button>
  );
}
