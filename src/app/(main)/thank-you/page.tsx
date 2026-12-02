import type { Metadata } from "next";
import ThankYouPage from "@/components/ThankYouPage";

export const metadata: Metadata = {
  title: "Thank you",
  description: "We received your message. We'll get back to you within one business day.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://www.rewiredketamine.com/thank-you",
  },
};

export default function Page() {
  return <ThankYouPage lang="en" />;
}
