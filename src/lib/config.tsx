import Link from "next/link";
import type { ReactNode } from "react";
import type { DrawingVideoConfig } from "@/components/mockups/drawing-video";
import type { HomeScreenVideoConfig } from "@/components/mockups/home-screen-video";

export const APP_STORE_ID = "6784477876";
export const APP_STORE_URL = `https://apps.apple.com/app/zeile/id${APP_STORE_ID}`;

/** The page ground (--background), repeated for the browser bars: meta tags can't read CSS. */
export const THEME_COLORS = { light: "#fdfbfc", dark: "#161314" };

const links = {
  appStore: APP_STORE_URL,
  email: "erikcativo@pm.me",
  contact: "/contact",
  privacy: "/privacy",
};

export const siteConfig = {
  name: "zeile",
  description: "Leave a little mark.",
  tagline:
    "zeile pairs you with one person. Draw something small, and it lands right on their Home Screen.",
  url: "https://www.zeileapp.com",
  cta: "Get zeile",
  /** the reassurance that sits under every App Store badge */
  ctaNote: "Free. You both need it, on iPhone or iPad.",
  /** beside the QR code that desktop visitors scan */
  qrNote: "Scan with your iPhone",
  keywords: [
    "zeile",
    "widget",
    "drawing",
    "doodle",
    "couples app",
    "long distance",
    "iOS widget",
    "home screen",
  ],
  links,
  hero: {
    headline: "Leave a little mark.",
    drawingVideo: {
      light: { src: "/videos/send-light.mp4" },
      dark: { src: "/videos/send-dark.mp4" },
      poster: "/images/screens/send-light-start.jpg",
      posterDark: "/images/screens/send-dark-start.jpg",
      finalPoster: "/images/screens/send-light-end.jpg",
      finalPosterDark: "/images/screens/send-dark-end.jpg",
      alt: "A screen recording of drawing and sending a doodle in zeile",
    } satisfies DrawingVideoConfig,
    finalWidgetImage: {
      src: "/images/screens/hero-widget-light.jpg",
      srcDark: "/images/screens/hero-widget-dark.jpg",
      alt: "A hand-drawn grumpy cat holding up a little sign",
      altDark: "A hand-drawn orange cat holding up a green sign",
      width: 632,
      height: 632,
    },
    /** the person whose drawings arrive on the living widget */
    sender: "Erik",
  },
  widget: {
    title: "Right there with your person.",
    description:
      "Your drawing shows up on their widget as soon as you send it. They see it the next time they pick up their phone.",
    video: {
      light: { src: "/videos/add-widget-light.mp4" },
      dark: { src: "/videos/add-widget-dark.mp4" },
      poster: "/videos/add-widget-light-poster.jpg",
      posterDark: "/videos/add-widget-dark-poster.jpg",
      finalPoster: "/videos/add-widget-light-end.jpg",
      finalPosterDark: "/videos/add-widget-dark-end.jpg",
      alt: "Adding the zeile widget to an iPhone Home Screen, where their drawing appears",
    } satisfies HomeScreenVideoConfig,
  },
  pairing: {
    title: "Pair up with one code.",
    description:
      "One of you makes a code, the other types it in, and you approve them. You won’t need an account or a phone number.",
    /** the same code on both sides of the handoff */
    screens: [
      {
        caption: "Your phone",
        src: "/images/screens/screen-pairing-light.png",
        srcDark: "/images/screens/screen-pairing-dark.png",
        alt: "zeile showing the pairing code K7RM24QZ, ready to share",
      },
      {
        caption: "Their phone",
        src: "/images/screens/pair-join-light.png",
        srcDark: "/images/screens/pair-join-dark.png",
        alt: "zeile on the other phone, with the same code typed in",
      },
    ],
    /** the app needs two people, so the site helps bring in the second */
    invite: {
      label: "Send zeile to your person",
      text: "Get zeile with me, so we can leave each other little drawings.",
      copied: "Link copied. Send it to them.",
    },
  },
  /** the audience-of-one beat: real drawings from History, and the privacy line */
  madeForTwo: {
    title: "Made for two.",
    content:
      "You only ever draw for one person. Your recent drawings hang in History, a little wall of the two of you.",
    privacy: {
      title: "Only your person can open them.",
      description:
        "Drawings are encrypted on your phone. Not even zeile or Apple can see them.",
    },
    drawings: [
      { src: "/images/wall/cat-tulip.jpg", alt: "An orange cat beside a pink tulip" },
      { src: "/images/wall/heart-eyes.jpg", alt: "Two eyes crying in front of a big heart" },
      { src: "/images/wall/laptop-cat.jpg", alt: "A grey cat in glasses at a laptop" },
      { src: "/images/wall/stretching-cat.jpg", alt: "A purple cat stretching on a blue cushion" },
      { src: "/images/wall/hatching-chick.jpg", alt: "A chick hatching, with two hearts" },
      { src: "/images/wall/paws-cat.jpg", alt: "A grey cat showing its pink paws" },
    ],
  },
  faqs: [
    {
      question: "Do we both need the app?",
      answer:
        "Yes, zeile is for two. You each install it, pair once, and add the widget to your Home Screens. It works on iPhone and iPad, iOS 17 and up.",
    },
    {
      question: "Is zeile free?",
      answer:
        "Yes. It’s free to download and free to use, and there’s nothing to upgrade to.",
    },
    {
      question: "How does pairing work?",
      answer:
        "One of you creates an 8-character code, the other types it in, and you approve them. A pair locks to exactly two devices, and you can unpair in Settings whenever you like.",
    },
    {
      question: "Is there an Android version?",
      answer:
        "No, sorry. zeile sends your drawings through iCloud, which doesn’t run on Android, and it’s just me building this on the side.",
    },
    {
      question: "Are my drawings private?",
      answer: (
        <>
          <p>
            Yes. Drawings are encrypted on your phone and can only be opened on
            your person’s. Not even zeile or Apple can see them. To deliver
            them, iCloud still sees your names, send times, and pair code.
          </p>
          <p className="mt-3">
            The{" "}
            <Link
              href={links.privacy}
              className="text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
            >
              privacy policy
            </Link>{" "}
            covers how your data is stored and how long drawings are kept.
          </p>
        </>
      ),
    },
    {
      question: "What does the widget show?",
      answer: (
        <>
          The latest drawing from your person, shown with
          {" “♥ from "}
          <span className="font-semibold italic">their name</span>
          {".” Recent drawings from both of you are in History, inside the app."}
        </>
      ),
    },
  ] as { question: string; answer: ReactNode }[],
  finalCta: {
    title: "Go leave the first mark.",
    description:
      "You probably have someone in mind. Draw them something here, then send the real thing.",
    canvasPlaceholder: "Draw a little doodle…",
    /** touch screens: the canvas waits for a tap so a thumb flick still scrolls */
    canvasTouchPlaceholder: "Tap here, then draw a little doodle…",
    localDisclosure: "Just a preview. Nothing leaves this page.",
    waitingCaption: "Your drawing will land here.",
    landingCaption: "That’s how it lands on their Home Screen.",
    inkLabel: "Ink",
    brushLabel: "Brush size",
    eraserLabel: "Eraser",
    undoLabel: "Undo",
    clearLabel: "Clear",
  },
  footer: {
    copyright: "© 2026 zeile",
    attribution: "Made for exactly two people.",
    links: [
      { label: "Download on the App Store", href: links.appStore },
      { label: "Contact", href: links.contact },
      { label: "Privacy policy", href: links.privacy },
    ],
  },
};
