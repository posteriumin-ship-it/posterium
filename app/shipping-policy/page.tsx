import type { Metadata } from "next";
import { LegalPolicyPage } from "@/components/legal/LegalPolicyPage";
import { LEGAL_POLICIES } from "@/content/legal-policies";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Posterium shipping policy for digital worldwide delivery and local Ex-YU/Balkan print delivery.",
};

export default function ShippingPolicyPage() {
  return <LegalPolicyPage policy={LEGAL_POLICIES.shippingPolicy} />;
}
