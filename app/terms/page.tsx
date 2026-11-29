import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | RepoPRobe",
  description: "Review the terms governing use of RepoPRobe.",
};

export default function TermsPage() {
  return <LegalPage documentName="terms-of-service" />;
}
