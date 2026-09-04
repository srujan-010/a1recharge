import { Metadata } from "next";
import Link from "next/link";
import { PremiumLegalLayout } from "@/components/layout/PremiumLegalLayout";
import { LegalSection } from "@/components/ui/legal/LegalSection";
import { IconList } from "@/components/ui/legal/IconList";
import { Callout } from "@/components/ui/legal/Callout";
import { ContactCards } from "@/components/ui/legal/ContactCards";
import { SupportCTA } from "@/components/ui/legal/SupportCTA";
import { AccountDeletionForm } from "@/components/ui/legal/AccountDeletionForm";
import { ShieldCheck, Lock, AlertTriangle, FileText, Smartphone, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Delete Account & Data Retention Policy | A1Recharge",
  description:
    "Request deletion of your A1Recharge account and understand how personal and financial transaction data are handled in compliance with Google Play Store policies and Indian regulations.",
  alternates: {
    canonical: "/delete-account",
  },
};

const sections = [
  { id: "overview", title: "Overview & Google Play Policy" },
  { id: "data-deleted", title: "Personal Data That Will Be Deleted" },
  { id: "data-retained", title: "Data Retained for Regulatory Compliance" },
  { id: "legal-basis", title: "Statutory & Legal Grounds for Retention" },
  { id: "wallet-balance", title: "Wallet Balance & Settlement Pre-requisite" },
  { id: "deletion-process", title: "Step-by-Step Procedure & Timelines" },
  { id: "in-app-deletion", title: "In-App Deletion Instructions" },
  { id: "request-form", title: "Submit Deletion Request Online" },
  { id: "faq", title: "Frequently Asked Questions" },
  { id: "contact-information", title: "Contact & Grievance Officer" },
];

export default function DeleteAccountPage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <PremiumLegalLayout
      icon="🗑️"
      title="Delete Account & Data Retention"
      description="Learn how to request deletion of your A1Recharge account and review our transparent data handling and regulatory retention practices."
      lastUpdated={currentDate}
      version="1.0"
      readingTime="4 Minutes"
      sections={sections}
    >
      <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed mb-12">
        <p className="text-xl text-slate-800 font-medium">
          At A1Recharge (operated by Vasavi Tech Solutions), we respect your right to privacy and control over your personal data.
        </p>
        <p>
          In accordance with Google Play&apos;s User Data policy on Account Deletion and applicable Indian data protection frameworks, we provide this dedicated web resource enabling users to initiate an account deletion request and understand how your data is handled.
        </p>
      </div>

      {/* Section 01: Overview */}
      <LegalSection id="overview" number="01" title="Overview & Google Play Policy">
        <p>
          Google Play Store guidelines mandate that apps offering in-app account creation must provide an accessible, transparent pathway for users to delete their account and associated personal data—both within the mobile application and externally through a dedicated web URL.
        </p>
        <p>
          Because A1Recharge is a digital recharge, utility payment, and wallet platform handling financial transactions, commissions, and taxation records, certain data must be retained under Indian statutory laws. This policy clearly delineates what personal information is permanently expunged versus what records must be preserved for audit, regulatory, and fraud prevention purposes.
        </p>
      </LegalSection>

      {/* Section 02: Data That Will Be Deleted */}
      <LegalSection id="data-deleted" number="02" title="Personal Data That Will Be Deleted">
        <p>
          Upon successful verification and approval of your account deletion request, the following personal data points are permanently removed from our active databases within 30 calendar days:
        </p>
        <IconList
          items={[
            "Profile Details: Full name, business trade name, profile avatar, and user bios.",
            "Authentication Credentials: Login passwords, PIN hashes, biometric unlock bindings, and two-factor authentication secrets.",
            "Session & Access Tokens: Active web and mobile JWT tokens, refresh tokens, and logged-in device authorizations.",
            "Marketing & Communication Preferences: Opt-in consents for promotional SMS, WhatsApp notifications, push notifications, and email campaigns.",
            "Device Identifiers: Firebase Cloud Messaging (FCM) push tokens, device IMEI/advertising IDs, and IP connection logs not tied to financial transaction audits.",
            "Saved Preferences: App customization settings, frequently contacted mobile numbers, and favorite recharge shortcuts."
          ]}
        />
        <Callout type="privacy" title="Irreversible Deactivation">
          Once your account is deleted, your registered mobile number cannot be used to log back into the existing account. You will forfeit access to active loyalty points or platform-specific non-financial rewards.
        </Callout>
      </LegalSection>

      {/* Section 03: Data Retained for Regulatory Compliance */}
      <LegalSection id="data-retained" number="03" title="Data Retained for Regulatory Compliance">
        <p>
          Google Play policies explicitly allow services to retain certain data when legitimately required for regulatory compliance, security, taxation, or fraud prevention. As a financial transaction facilitator, A1Recharge retains the following records:
        </p>
        <IconList
          items={[
            "Financial Transaction Logs: Detailed records of mobile recharges, DTH top-ups, utility bill payments, BBPS transactions, operator reference numbers, and transaction timestamps.",
            "Wallet Ledger Audit Trail: Immutable historical records of wallet top-ups, debits, credits, bank transfer UTRs, and commission disbursement entries.",
            "Invoicing & Tax Records: Goods and Services Tax (GST) invoices, TDS deduction statements, and billing summaries required for statutory audit filings.",
            "Anti-Fraud & Security Logs: Dispute history, chargeback records, and risk assessment logs necessary to protect users, banking partners, and our platform against financial fraud or cybercrime."
          ]}
        />
        <Callout type="important" title="Strict Protection of Retained Records">
          Retained financial records are strictly isolated from operational and marketing workflows. They are encrypted at rest, access-restricted to authorized legal and audit compliance officers, and will never be shared with advertisers or third parties.
        </Callout>
      </LegalSection>

      {/* Section 04: Statutory & Legal Grounds */}
      <LegalSection id="legal-basis" number="04" title="Statutory & Legal Grounds for Retention">
        <p>
          The retention of financial and transactional records is conducted in strict compliance with the following statutory obligations and regulatory frameworks in the Republic of India:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>RBI & PPI Directives</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reserve Bank of India Master Directions on Prepaid Payment Instruments (PPIs) and Payment Settlement Systems mandate maintaining complete audit trails for electronic transactions.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold text-sm">
              <Lock className="w-4 h-4 text-purple-600" />
              <span>Prevention of Money Laundering</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Under the Prevention of Money Laundering Act (PMLA), 2002, entities handling financial transactions must maintain records of transactions for a statutory period (typically 5 years).
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold text-sm">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>Income Tax & GST Acts</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Section 44AA of the Income Tax Act, 1961, and Sections 35-36 of the Central Goods and Services Tax Act, 2017, mandate retaining books of account and tax invoices for up to 8 financial years.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Information Technology Act</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              The Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules mandate retention of relevant system logs to assist law enforcement agencies upon lawful request.
            </p>
          </div>
        </div>
      </LegalSection>

      {/* Section 05: Wallet Balance Settlement */}
      <LegalSection id="wallet-balance" number="05" title="Wallet Balance & Settlement Pre-requisite">
        <p>
          Prior to submitting an account deletion request, users must ensure their A1Recharge wallet balance has been properly resolved:
        </p>
        <IconList
          items={[
            "Exhaust Wallet Balance: You are encouraged to utilize any remaining balance towards mobile recharges or utility bill payments before initiating closure.",
            "Refund or Settlement Request: If you have an outstanding refundable balance, you must submit a ticket to our support desk in accordance with our Refund Policy before requesting account termination.",
            "Unclaimed Balances: Any remaining balance left unaddressed after confirmation of deletion is subject to statutory handling and may no longer be retrievable through regular app interfaces."
          ]}
        />
        <p className="mt-4 text-sm text-slate-600">
          Review our{" "}
          <Link href="/refund-policy" className="text-blue-600 font-semibold hover:underline">
            Refund &amp; Cancellation Policy
          </Link>{" "}
          for detailed timelines on wallet balance reconciliation.
        </p>
      </LegalSection>

      {/* Section 06: Step-by-Step Procedure */}
      <LegalSection id="deletion-process" number="06" title="Step-by-Step Procedure & Timelines">
        <div className="space-y-4 my-6">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-sm">
              1
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Submission of Request</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Submit the online form below or initiate the deletion flow within the A1Recharge Android App. You will receive an acknowledgment reference code.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-sm">
              2
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Security Verification (24–48 Hours)</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                To prevent malicious or unauthorized account deletions, our compliance team verifies your identity via OTP or a confirmation call to your registered mobile number.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0 text-sm">
              3
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Account Deactivation &amp; Session Termination</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Once verified, all active user sessions are terminated immediately. Your account will be marked inactive and access to the app and web portals is suspended.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center flex-shrink-0 text-sm">
              4
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Permanent Personal Data Purge (Within 30 Days)</h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                All personal credentials, device tokens, and marketing profiles are purged from production systems within 30 days. Financial audit ledgers are sealed in compliance with statutory retention laws.
              </p>
            </div>
          </div>
        </div>
      </LegalSection>

      {/* Section 07: In-App Deletion */}
      <LegalSection id="in-app-deletion" number="07" title="In-App Deletion Instructions">
        <p>
          If you currently have the A1Recharge application installed on your Android device, you may also request deletion directly from the mobile interface:
        </p>
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 my-4 text-sm text-slate-700 space-y-2.5">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Smartphone className="w-4 h-4 text-blue-600" />
            <span>Path within the Android App:</span>
          </div>
          <ol className="list-decimal list-inside space-y-1.5 pl-2 text-xs md:text-sm text-slate-600">
            <li>Open the <strong>A1Recharge App</strong> and log in with your credentials.</li>
            <li>Tap on the <strong>Profile / Account</strong> icon in the bottom or navigation drawer.</li>
            <li>Select <strong>Settings &amp; Security</strong>.</li>
            <li>Scroll to <strong>Account Actions</strong> and tap <strong>Request Account Deletion</strong>.</li>
            <li>Read the terms regarding wallet settlement and regulatory data retention, then tap <strong>Confirm Deletion</strong>.</li>
          </ol>
        </div>
      </LegalSection>

      {/* Section 08: Online Form */}
      <div id="request-form" className="scroll-mt-32 my-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Submit Account Deletion Request Online</h2>
            <p className="text-sm text-slate-500">Google Play Web Resource &amp; External Request Portal</p>
          </div>
        </div>
        <AccountDeletionForm />
      </div>

      {/* Section 09: FAQ */}
      <LegalSection id="faq" number="08" title="Frequently Asked Questions">
        <div className="space-y-4 my-6">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm mb-1.5 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-blue-600" /> Can I cancel my account deletion request?
            </h4>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Yes. If you submitted a request by accident or changed your mind, please contact our support team at vasavitechsolutions06@gmail.com within 24 hours of submission with your Request Reference ID to halt the deletion process.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm mb-1.5 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-blue-600" /> How can I get transaction receipts after account deletion?
            </h4>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Because retained financial records are strictly archived and decoupled from active user profiles, you can request past transaction receipts or GST invoices by writing to our compliance officer with the relevant transaction UTR, date, and registered mobile number.
            </p>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm mb-1.5 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-blue-600" /> Can I re-register with the same phone number later?
            </h4>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              Yes, once your existing account has completed the 30-day purge cycle, your mobile number is released and may be registered as a brand new account subject to fresh verification and onboarding.
            </p>
          </div>
        </div>
      </LegalSection>

      {/* Section 10: Contact Information */}
      <div id="contact-information" className="scroll-mt-32">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact &amp; Grievance Officer</h2>
        <p className="text-slate-600 mb-2">
          For questions, escalations, or inquiries regarding data protection and account deletion, please reach out to our designated compliance desk:
        </p>
        <p className="text-slate-900 font-bold mb-6">Vasavi Tech Solutions (A1Recharge)</p>
        <ContactCards />
      </div>

      <SupportCTA />
    </PremiumLegalLayout>
  );
}
