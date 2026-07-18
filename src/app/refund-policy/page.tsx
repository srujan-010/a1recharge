import { Metadata } from "next";
import { PremiumLegalLayout } from "@/components/layout/PremiumLegalLayout";
import { LegalSection } from "@/components/ui/legal/LegalSection";
import { IconList } from "@/components/ui/legal/IconList";
import { Callout } from "@/components/ui/legal/Callout";
import { ContactCards } from "@/components/ui/legal/ContactCards";
import { SupportCTA } from "@/components/ui/legal/SupportCTA";

export const metadata: Metadata = {
  title: "Refund Policy | A1Recharge",
  description: "Read the Refund and Cancellation Policy of A1Recharge to understand how we process failed transactions and wallet refunds.",
  alternates: {
    canonical: "/refund-policy",
  },
};

const sections = [
  { id: "eligibility-for-refunds", title: "Eligibility For Refunds" },
  { id: "refunds-request-process", title: "Refunds Request Process" },
  { id: "refund-processing", title: "Refund Processing" },
  { id: "changes-to-policy", title: "Changes to the Policy" },
  { id: "contact-information", title: "Contact Information" },
];

export default function RefundPolicyPage() {
  const currentDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  
  return (
    <PremiumLegalLayout
      icon="💳"
      title="Refund Policy"
      description="Understand the terms and conditions regarding refunds for transactions made through the A1Recharge platform."
      lastUpdated={currentDate}
      version="1.0"
      readingTime="3 Minutes"
      sections={sections}
    >
      <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed mb-12">
        <p className="text-xl text-slate-800 font-medium">
          Thank you for using A1 Recharge, the growing mobile recharge and utility payment platform.
        </p>
        <p>
          We strive to provide good service and ensure customer satisfaction. This refund policy outlines the terms and conditions regarding refunds for mobile recharge and utility transactions made through the A1 Recharge platform.
        </p>
      </div>

      <LegalSection id="eligibility-for-refunds" number="01" title="Eligibility For Refunds">
        <p>
          A1Recharge will provide refunds only in the following cases:
        </p>
        <IconList items={[
          "If a mobile recharge, utility payment, or other transaction fails due to technical issues or errors on our platform.",
          "Refund requests for failed transactions must be reported by the user within 24 hours from the date of the failed transaction.",
          "Money will be refunded within 24 hours if a transaction failed due to our error.",
          "Users are allowed up to 10 refund requests per calendar month for transactions that failed due to user's error (e.g., incorrect mobile number, operator/circle, or amount).",
          "From the 11th user-error request onwards, a processing fee of Rs 10 per request will be deducted from the user's wallet."
        ]} />
      </LegalSection>

      <LegalSection id="refunds-request-process" number="02" title="Refunds Request Process">
        <p>
          To request a refund for a failed transaction, the user must contact A1Recharge customer support within 24 hours from the date of the failed transaction. The user must provide the following details:
        </p>
        <IconList items={[
          "Transaction ID or Reference number",
          "Mobile number for which the recharge was intended",
          "Date and time of the transaction",
          "Reason for the refund request"
        ]} />
        <p>
          Refund requests can be submitted by contacting our customer support via email or phone. Contact details are available in the section below.
        </p>
      </LegalSection>

      <LegalSection id="refund-processing" number="03" title="Refund Processing">
        <p>
          A1Recharge handles refunds efficiently to ensure minimal disruption to your business operations:
        </p>
        <IconList items={[
          "A1Recharge will review the refund request and the provided details within 3-5 working days of receiving the request.",
          "If the refund request for a failed transaction is approved, the refund amount will be credited to the user's A1Recharge wallet within 3-5 working days.",
          "The refunded amount can be used for future mobile recharges or other transactions on the A1Recharge platform."
        ]} />
        <Callout type="important" title="Wallet Credits Only">
          Approved refunds are credited directly to your A1Recharge wallet and cannot be transferred back to your bank account.
        </Callout>
      </LegalSection>

      <LegalSection id="changes-to-policy" number="04" title="Changes to the Refund Policy">
        <p>
          A1Recharge reserves the right to modify or update this refund policy at any time. Any changes to the policy will be effective immediately upon posting on our website.
        </p>
        <p>
          It is the user's responsibility to review the refund policy periodically to stay informed about any updates or changes. If you have any questions or concerns regarding our refund policy, please contact our customer support team, who will be happy to assist you.
        </p>
      </LegalSection>

      <div id="contact-information" className="scroll-mt-32">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Information</h2>
        <p className="text-slate-600 mb-2">For any questions or grievances regarding this Refund Policy, please contact:</p>
        <p className="text-slate-900 font-bold mb-6">A1Recharge</p>
        <ContactCards />
      </div>

      <SupportCTA />
    </PremiumLegalLayout>
  );
}
