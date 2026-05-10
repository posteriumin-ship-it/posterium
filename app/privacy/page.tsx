import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { LEGAL_POLICIES } from "@/content/legal-policies";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Posterium privacy policy for request forms, contact messages and first-party internal analytics.",
};

export default function PrivacyPage() {
  return <LegalPolicyPage policy={LEGAL_POLICIES.privacy} />;
}
