"use client";

import { PaperToast, useToast } from "@/components/ui/paper-toast";
import { cn } from "@/lib/utils";

/**
 * The email, rendered as a button: clicking copies the address to the
 * clipboard and floats a brand toast, instead of firing a mailto: (which
 * dumps people into a mail client they may not use).
 */
export function CopyEmail({
  email,
  className,
}: {
  email: string;
  className?: string;
}) {
  const toast = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard API is unavailable (insecure context / old browser).
      return;
    }
    toast.show();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email} to clipboard`}
        className={cn("cursor-pointer select-text", className)}
      >
        {email}
      </button>
      <PaperToast visible={toast.visible} message="Copied. Your move." />
    </>
  );
}
