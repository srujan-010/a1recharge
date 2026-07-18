import { Metadata } from "next";
import { PremiumLegalLayout } from "@/components/layout/PremiumLegalLayout";
import { LegalSection } from "@/components/ui/legal/LegalSection";
import { IconList } from "@/components/ui/legal/IconList";
import { Callout } from "@/components/ui/legal/Callout";
import { ContactCards } from "@/components/ui/legal/ContactCards";
import { SupportCTA } from "@/components/ui/legal/SupportCTA";

export const metadata: Metadata = {
  title: "Terms & Conditions | A1Recharge",
  description: "Read the Terms & Conditions governing your use of the A1Recharge digital recharge and utility payment platform.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const sections = [
  { id: "acceptance-of-terms", title: "Acceptance of Terms" },
  { id: "eligibility", title: "Eligibility" },
  { id: "account-registration", title: "Account Registration" },
  { id: "services", title: "Services" },
  { id: "kyc-compliance", title: "KYC Compliance" },
  { id: "user-responsibilities", title: "User Responsibilities" },
  { id: "wallet-usage", title: "Wallet Usage" },
  { id: "transactions", title: "Transactions" },
  { id: "failed-transactions", title: "Failed Transactions" },
  { id: "commission", title: "Commission" },
  { id: "prohibited-activities", title: "Prohibited Activities" },
  { id: "account-suspension", title: "Account Suspension" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "privacy", title: "Privacy" },
  { id: "limitation-of-liability", title: "Limitation of Liability" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "changes-to-terms", title: "Changes to Terms" },
  { id: "governing-law", title: "Governing Law" },
  { id: "contact-information", title: "Contact Information" },
];

export default function TermsAndConditionsPage() {
  const currentDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  
  return (
    <PremiumLegalLayout
      icon="⚖️"
      title="Terms & Conditions"
      description="These Terms govern your use of the A1Recharge website, application, and related services."
      lastUpdated={currentDate}
      version="1.0"
      readingTime="5 Minutes"
      sections={sections}
    >
      <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed mb-12">
        <p className="text-xl text-slate-800 font-medium">
          Welcome to A1Recharge, a digital recharge and utility payment platform powered by Vasavi Tech Solutions.
        </p>
        <p>
          These Terms & Conditions govern your access to and use of the A1Recharge website, mobile application, and all related services.
        </p>
        <p>
          By accessing our website, downloading the application, registering an account, or using any A1Recharge services, you acknowledge that you have read, understood, and agreed to be bound by these Terms & Conditions, our Privacy Policy, and our Refund Policy.
        </p>
        <Callout type="important" title="Important Notice">
          If you do not agree with these Terms, please discontinue use of our website and application immediately.
        </Callout>
      </div>

      <LegalSection id="acceptance-of-terms" number="01" title="Acceptance of Terms">
        <p>
          By creating an account or using A1Recharge, you confirm that you have read, understood, and accepted these Terms & Conditions, the Privacy Policy, and the Refund Policy.
        </p>
      </LegalSection>

      <LegalSection id="eligibility" number="02" title="Eligibility">
        <p>
          Users must be at least 18 years of age and legally capable of entering into a binding agreement under applicable law.
        </p>
      </LegalSection>

      <LegalSection id="account-registration" number="03" title="Account Registration">
        <p>
          Users must provide accurate, complete, and up-to-date information during registration. You are responsible for maintaining the confidentiality of your login credentials and for all activities carried out through your account.
        </p>
      </LegalSection>

      <LegalSection id="services" number="04" title="Services">
        <p>
          A1Recharge provides services that may include:
        </p>
        <IconList items={[
          "Mobile Recharge",
          "DTH Recharge",
          "Electricity & Utility Bill Payments",
          "AEPS",
          "DMT",
          "Other digital financial services where available"
        ]} />
        <p>
          The availability of services may change without prior notice.
        </p>
      </LegalSection>

      <LegalSection id="kyc-compliance" number="05" title="KYC Compliance">
        <p>
          Certain services, including AEPS, DMT, or other regulated financial services, require successful KYC verification. Users agree to provide accurate KYC documents when requested.
        </p>
      </LegalSection>

      <LegalSection id="user-responsibilities" number="06" title="User Responsibilities">
        <p>
          Users are solely responsible for entering the correct:
        </p>
        <IconList items={[
          "Mobile Number",
          "Operator",
          "Consumer Number or Account Number",
          "Bank Details",
          "Recharge Amount",
          "Any other transaction information"
        ]} />
        <Callout type="important" title="User Liability">
          A1Recharge shall not be responsible for losses arising from incorrect information entered by the user.
        </Callout>
      </LegalSection>

      <LegalSection id="wallet-usage" number="07" title="Wallet Usage">
        <p>
          Wallet balances may only be used for services available within the application. Users are responsible for ensuring sufficient wallet balance before initiating any transaction.
        </p>
      </LegalSection>

      <LegalSection id="transactions" number="08" title="Transactions">
        <p>
          All transactions are subject to successful processing by banks, payment gateways, operators, and API partners. Transaction success cannot be guaranteed in every circumstance.
        </p>
      </LegalSection>

      <LegalSection id="failed-transactions" number="09" title="Failed Transactions">
        <p>
          In case of technical failure, refunds or wallet credits shall be processed according to the Refund Policy. Delays caused by operators, banks, or API providers are beyond the control of A1Recharge.
        </p>
      </LegalSection>

      <LegalSection id="commission" number="10" title="Commission">
        <p>
          Retailer commissions are determined according to the commission structure applicable at the time of the transaction and may change from time to time without prior notice.
        </p>
      </LegalSection>

      <LegalSection id="prohibited-activities" number="11" title="Prohibited Activities">
        <p>
          Users shall not:
        </p>
        <IconList items={[
          "Use the application for unlawful activities.",
          "Submit false KYC information.",
          "Attempt unauthorized access.",
          "Abuse promotional offers.",
          "Perform fraudulent transactions."
        ]} />
        <p>
          Violation may result in immediate suspension or permanent termination.
        </p>
      </LegalSection>

      <LegalSection id="account-suspension" number="12" title="Account Suspension">
        <p>
          A1Recharge reserves the right to suspend or terminate any account suspected of fraud, misuse, illegal activity, policy violations, or regulatory non-compliance.
        </p>
      </LegalSection>

      <LegalSection id="intellectual-property" number="13" title="Intellectual Property">
        <p>
          All content, logos, trademarks, software, graphics, and materials available within A1Recharge remain the exclusive property of the company and may not be copied or reproduced without written permission.
        </p>
      </LegalSection>

      <LegalSection id="privacy" number="14" title="Privacy">
        <Callout type="privacy" title="Data Privacy">
          Collection and use of personal information are governed by the A1Recharge Privacy Policy. Personal information is handled securely according to regulatory guidelines.
        </Callout>
      </LegalSection>

      <LegalSection id="limitation-of-liability" number="15" title="Limitation of Liability">
        <p>
          To the maximum extent permitted by law, A1Recharge shall not be liable for indirect, incidental, consequential, or special damages, including losses caused by operator failures, banking downtime, API provider outages, network interruptions, or user errors.
        </p>
      </LegalSection>

      <LegalSection id="third-party-services" number="16" title="Third-Party Services">
        <p>
          Certain services are provided through authorized third-party operators, banks, payment gateways, and API providers. A1Recharge is not responsible for delays or failures caused by such third parties.
        </p>
      </LegalSection>

      <LegalSection id="changes-to-terms" number="17" title="Changes to Terms">
        <p>
          A1Recharge reserves the right to modify these Terms & Conditions at any time. Continued use of the application after changes are published constitutes acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" number="18" title="Governing Law">
        <p>
          These Terms & Conditions shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of the competent courts where the company is registered.
        </p>
      </LegalSection>

      <div id="contact-information" className="scroll-mt-32">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Information</h2>
        <p className="text-slate-600 mb-2">For any questions or grievances regarding these Terms &amp; Conditions, please contact:</p>
        <p className="text-slate-900 font-bold mb-6">A1Recharge</p>
        <ContactCards />
      </div>

      <SupportCTA />
    </PremiumLegalLayout>
  );
}
