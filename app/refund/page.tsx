import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Refunds — Zone",
  description: "Refund policy for Zone licenses.",
};

export default function RefundPage() {
  return (
    <SubpageLayout
      title="Refunds"
      description="A common pattern for indie Mac utilities is to mirror the trial window: if someone paid but the app truly does not work for them, offer a simple refund path."
      back={{ href: "/", label: "Home" }}
    >
      <h2>Policy (template)</h2>
      <p>
        If you request a refund within 14 days of purchase and have not abused the policy (e.g. repeated
        chargebacks), we will instruct the payment processor to refund your order. This aligns with the
        14-day trial philosophy: you should not pay unless the app is useful on your machine.
      </p>

      <h2>How to request</h2>
      <p>
        Email support from the address you used at checkout with your order reference. Response times depend
        on team size — set expectations honestly on this page.
      </p>

      <h2>Chargebacks</h2>
      <p>
        Please contact us first. Chargebacks incur fees and may result in license revocation across vendors.
      </p>
    </SubpageLayout>
  );
}
