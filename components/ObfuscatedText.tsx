"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { contactHref, decodeContact } from "@/lib/utils/contactLinks";

type ObfuscatedTextProps = {
  encoded: string;
  label?: string;
  revealLabel?: string;
  className?: string;
  multiline?: boolean;
  asLinkType?: "mailto" | "tel";
};

export function ObfuscatedText({
  encoded,
  label,
  revealLabel = "anzeigen",
  className,
  multiline = false,
  asLinkType,
}: ObfuscatedTextProps) {
  const [revealed, setRevealed] = useState(false);
  const decoded = revealed ? decodeContact(encoded) : "";
  const href = asLinkType ? contactHref(asLinkType, decoded) : undefined;
  const content = multiline ? (
    <span className="whitespace-pre-line">{decoded}</span>
  ) : (
    <span>{decoded}</span>
  );

  return (
    <span className={className}>
      {label ? <span className="font-medium text-foreground">{label} </span> : null}
      {revealed ? (
        href ? (
          <a
            href={href}
            className="text-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
          >
            {content}
          </a>
        ) : (
          content
        )
      ) : (
        <button
          type="button"
          onClick={() => { setRevealed(true); }}
          className="text-indigo-500 hover:text-indigo-600 underline decoration-dotted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background rounded-sm"
        >
          {revealLabel}
        </button>
      )}
    </span>
  );
}

type ObfuscatedActionProps = {
  encoded: string;
  actionType: "mailto" | "tel";
  label: string;
  className?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
};

export function ObfuscatedAction({
  encoded,
  actionType,
  label,
  className,
  variant,
  size,
}: ObfuscatedActionProps) {
  const handleClick = () => {
    const href = contactHref(actionType, decodeContact(encoded));
    if (!href) return;
    // A validated contact URL opens the user's chosen mail or telephone handler.
    const link = document.createElement("a");
    link.href = href;
    link.click();
  };

  return (
    <Button type="button" onClick={handleClick} className={className} variant={variant} size={size}>
      {label}
    </Button>
  );
}
