import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | RepoPRobe",
  description: "Read how RepoPRobe collects, uses, stores, shares and deletes information.",
};

export default function PrivacyPage() {
  return <LegalPage documentName="privacy-policy" />;
}
