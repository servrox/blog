import type { Metadata } from "next";
import { CvPageClient } from "./cv-page";

export const metadata: Metadata = {
  title: "Marcel Mayer — CV",
  description:
    "Entrepreneur, AI architect, and engineering leader. View Marcel Mayer's CV, experience, and core strengths.",
  openGraph: {
    title: "Marcel Mayer — CV",
    description:
      "Entrepreneur, AI architect, and engineering leader. View Marcel Mayer's CV and career milestones.",
    images: [
      {
        url: "/cv/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Marcel Mayer CV preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Page() {
  return <CvPageClient />;
}
