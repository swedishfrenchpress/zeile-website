"use client";

import { PaperToast, useToast } from "@/components/ui/paper-toast";
import { siteConfig } from "@/lib/config";

/**
 * zeile needs two people, so this hands the App Store link to the second one:
 * the share sheet where there is one, otherwise a copied link.
 */
export function InviteLink() {
  const { label, text, copied } = siteConfig.pairing.invite;
  const toast = useToast();

  const handleInvite = async () => {
    const url = siteConfig.links.appStore;
    // Desktop share menus are hit and miss; a copied link always pastes.
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (isTouch && navigator.share) {
      try {
        await navigator.share({ title: siteConfig.name, text, url });
        return;
      } catch (error) {
        // closing the share sheet is an answer, not a failure
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    toast.show();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInvite}
        className="cursor-pointer py-2.5 type-button text-base text-primary underline decoration-2 underline-offset-4 transition-[color,scale] duration-[160ms] ease-out-quart hover:text-foreground active:scale-[0.97] motion-reduce:active:scale-100"
      >
        {label}
      </button>
      <PaperToast visible={toast.visible} message={copied} />
    </>
  );
}
