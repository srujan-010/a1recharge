import { Metadata } from "next";
import Link from "next/link";
import { PremiumLegalLayout } from "@/components/layout/PremiumLegalLayout";
import { LegalSection } from "@/components/ui/legal/LegalSection";
import { IconList } from "@/components/ui/legal/IconList";
import { Callout } from "@/components/ui/legal/Callout";
import { ContactCards } from "@/components/ui/legal/ContactCards";
import { SupportCTA } from "@/components/ui/legal/SupportCTA";

export const metadata: Metadata = {
  title: "Privacy Policy | A1Recharge",
  description: "Read the Privacy Policy of A1Recharge to understand how we collect, use, and protect your data.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "personal-information", title: "Personal Information" },
  { id: "device-information", title: "Device Information" },
  { id: "transaction-information", title: "Transaction Information" },
  { id: "cookies", title: "Cookies" },
  { id: "how-information-is-used", title: "How Information is Used" },
  { id: "data-security", title: "Data Security" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "user-rights", title: "User Rights" },
  { id: "data-retention", title: "Data Retention" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "policy-updates", title: "Policy Updates" },
  { id: "contact-information", title: "Contact Information" },
];

export default function PrivacyPolicyPage() {
  const currentDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  
  return (
    <PremiumLegalLayout
      icon="🛡"
      title="Privacy Policy"
      description="Learn how A1Recharge collects, uses, and protects your personal and financial data."
      lastUpdated={currentDate}
      version="1.0"
      readingTime="4 Minutes"
      sections={sections}
    >
      <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed mb-12">
        <p className="text-xl text-slate-800 font-medium">
          At A1Recharge (powered by Vasavi Tech Solutions), we are deeply committed to protecting your privacy and ensuring the security of your personal and financial information.
        </p>
        <p>
          This Privacy Policy outlines how we collect, use, disclose, and safeguard your data when you use our website, mobile application, and related services.
        </p>
      </div>

      <LegalSection id="information-we-collect" number="01" title="Information We Collect">
        <p>
          We collect various types of information to provide and improve our services to you securely and efficiently. This information is collected directly from you when you register, as well as automatically through your use of our platform.
        </p>
      </LegalSection>

      <LegalSection id="personal-information" number="02" title="Personal Information">
        <p>
          When you create an account, complete your KYC, or use our services, we may collect:
        </p>
        <IconList items={[
          "Full Name",
          "Mobile Number",
          "Email Address",
          "Business Address and Location",
          "KYC Documents (such as PAN, Aadhaar) where required by regulatory authorities"
        ]} />
      </LegalSection>

      <LegalSection id="device-information" number="03" title="Device Information">
        <p>
          To ensure security and prevent fraud, we automatically collect information about the devices you use to access A1Recharge, including:
        </p>
        <IconList items={[
          "IP Address",
          "Device model, OS version, and unique device identifiers",
          "Browser type and version",
          "Network information"
        ]} />
      </LegalSection>

      <LegalSection id="transaction-information" number="04" title="Transaction Information">
        <p>
          When you conduct transactions through A1Recharge, we collect details related to the transaction, including:
        </p>
        <IconList items={[
          "Transaction amount and date",
          "Beneficiary details (e.g., mobile number, consumer ID, bank account numbers)",
          "Operator or service provider details",
          "Wallet balance and transaction history"
        ]} />
      </LegalSection>

      <LegalSection id="cookies" number="05" title="Cookies">
        <p>
          We use cookies and similar tracking technologies to enhance your experience, remember your preferences, and understand how you navigate our platform. You can configure your browser to reject cookies, though this may limit your ability to use certain features of A1Recharge.
        </p>
      </LegalSection>

      <LegalSection id="how-information-is-used" number="06" title="How Information is Used">
        <p>
          We use the collected information for the following purposes:
        </p>
        <IconList items={[
          "To process your recharge and bill payment transactions instantly.",
          "To verify your identity and comply with regulatory KYC requirements.",
          "To calculate and disburse commissions accurately.",
          "To detect, prevent, and mitigate fraud or unauthorized access.",
          "To communicate with you regarding updates, offers, account alerts, and customer support.",
          "To improve our application and website performance."
        ]} />
      </LegalSection>

      <LegalSection id="data-security" number="07" title="Data Security">
        <Callout type="privacy" title="Bank-Grade Security">
          We implement robust, industry-standard security measures, including 256-bit SSL encryption, to protect your data during transmission and at rest. Your sensitive financial credentials and passwords are encrypted and never stored in plain text.
        </Callout>
      </LegalSection>

      <LegalSection id="third-party-services" number="08" title="Third-Party Services">
        <p>
          We do not sell your personal data to third parties. We only share necessary information with our telecom operators, biller partners, payment gateways, and banking partners strictly for the purpose of executing your requested transactions and complying with legal obligations.
        </p>
      </LegalSection>

      <LegalSection id="user-rights" number="09" title="User Rights">
        <p>
          Depending on applicable laws, you may have the right to access, correct, or request the deletion of your personal data. You may also opt-out of receiving promotional communications at any time.
        </p>
        <p className="mt-3">
          To submit an official account deletion request and review the full details of what personal data is erased versus financial records retained under Indian regulatory compliance, please visit our dedicated{" "}
          <Link href="/delete-account" className="text-blue-600 font-semibold hover:underline">
            Account Deletion &amp; Data Retention Page
          </Link>.
        </p>
      </LegalSection>

      <LegalSection id="data-retention" number="10" title="Data Retention">
        <p>
          We retain your personal and transaction data for as long as your account is active, or as long as necessary to fulfill the purposes outlined in this policy, comply with our legal and regulatory obligations, resolve disputes, and enforce our agreements.
        </p>
        <p className="mt-3">
          Pursuant to statutory obligations (including RBI Master Directions, PMLA 2002, and Indian GST/Income Tax laws), financial ledgers, wallet transactions, and commission records are retained in secure, access-restricted archival storage for the mandated statutory retention period even after personal account credentials are purged. Detailed terms are documented in our{" "}
          <Link href="/delete-account" className="text-blue-600 font-semibold hover:underline">
            Data Retention &amp; Deletion Schedule
          </Link>.
        </p>
      </LegalSection>

      <LegalSection id="childrens-privacy" number="11" title="Children's Privacy">
        <p>
          Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that a child has provided us with personal data, we will take steps to delete such information immediately.
        </p>
      </LegalSection>

      <LegalSection id="policy-updates" number="12" title="Policy Updates">
        <p>
          We may update this Privacy Policy periodically to reflect changes in our practices or regulatory requirements. We encourage you to review this page regularly. Continued use of A1Recharge after changes are published constitutes your acceptance of the revised policy.
        </p>
      </LegalSection>

      <div id="contact-information" className="scroll-mt-32">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Information</h2>
        <p className="text-slate-600 mb-2">For any questions or grievances regarding this Privacy Policy, please contact:</p>
        <p className="text-slate-900 font-bold mb-6">A1Recharge</p>
        <ContactCards />
      </div>

      <SupportCTA />
    </PremiumLegalLayout>
  );
}
