"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Copy, Check, Phone, Mail, ShieldAlert, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FormState {
  mobile: string;
  fullName: string;
  email: string;
  reason: string;
  remarks: string;
  walletAcknowledged: boolean;
  retentionAcknowledged: boolean;
}

const INITIAL_STATE: FormState = {
  mobile: "",
  fullName: "",
  email: "",
  reason: "",
  remarks: "",
  walletAcknowledged: false,
  retentionAcknowledged: false,
};

export function AccountDeletionForm() {
  const [formData, setFormData] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};

    const cleanMobile = formData.mobile.replace(/\D/g, "");
    if (!cleanMobile) {
      newErrors.mobile = "Mobile number is required";
    } else if (cleanMobile.length !== 10 || !/^[6-9]\d{9}$/.test(cleanMobile)) {
      newErrors.mobile = "Please enter a valid 10-digit Indian mobile number (starts with 6-9)";
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name / business name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.reason) {
      newErrors.reason = "Please select a reason for account deletion";
    }

    if (!formData.walletAcknowledged) {
      newErrors.walletAcknowledged = "You must confirm the status of your wallet balance before requesting deletion";
    }

    if (!formData.retentionAcknowledged) {
      newErrors.retentionAcknowledged = "You must acknowledge the regulatory retention policy for financial records";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable submission and generate reference ID
    setTimeout(() => {
      const randomSuffix = Math.floor(100000 + Math.random() * 900000);
      const referenceId = `A1-DEL-${randomSuffix}`;
      setSubmittedReference(referenceId);
      setIsSubmitting(false);
    }, 700);
  };

  const handleCopyReference = () => {
    if (!submittedReference) return;
    navigator.clipboard.writeText(submittedReference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setFormData(INITIAL_STATE);
    setErrors({});
    setSubmittedReference(null);
  };

  if (submittedReference) {
    const emailSubject = encodeURIComponent(`Account Deletion Request Verification - ${submittedReference}`);
    const emailBody = encodeURIComponent(
      `Hello A1Recharge Support Team,\n\nI have submitted an account deletion request via the web portal.\n\n` +
      `Reference Number: ${submittedReference}\n` +
      `Registered Mobile: ${formData.mobile}\n` +
      `Registered Name: ${formData.fullName}\n` +
      `Registered Email: ${formData.email}\n` +
      `Reason: ${formData.reason}\n\n` +
      `Please proceed with the verification and deactivation of my account.\n\nThank you.`
    );

    return (
      <div className="bg-gradient-to-b from-emerald-50/70 to-white p-6 md:p-10 rounded-2xl border border-emerald-200/80 shadow-sm transition-all">
        <div className="flex items-center gap-3 text-emerald-700 mb-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Deletion Request Received</h3>
            <p className="text-sm text-emerald-700 font-medium">Ticket Created &amp; Queued for Verification</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-emerald-100 mb-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Request Reference ID</span>
              <span className="text-2xl font-mono font-extrabold text-slate-900 tracking-tight">{submittedReference}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyReference}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-lg transition-colors w-fit cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
              {copied ? "Copied to Clipboard" : "Copy Reference"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Registered Mobile:</span>
              <span className="font-semibold text-slate-800 text-sm">{formData.mobile}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Account Name:</span>
              <span className="font-semibold text-slate-800 text-sm">{formData.fullName}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Status:</span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Pending Verification
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-slate-600 text-sm mb-8 leading-relaxed">
          <p className="font-semibold text-slate-800">What happens next?</p>
          <ul className="list-disc list-inside space-y-1.5 pl-1 text-slate-600">
            <li>
              <strong>Verification Call/SMS:</strong> For account security and anti-fraud protection, our verification desk will contact your registered phone number within <strong>24 to 48 business hours</strong>.
            </li>
            <li>
              <strong>Session Invalidation:</strong> Once verified, your account will be immediately signed out of all mobile apps and web portals.
            </li>
            <li>
              <strong>Personal Data Purge:</strong> Your authentication credentials, profile, and marketing identifiers will be purged within <strong>30 days</strong>.
            </li>
            <li>
              <strong>Financial Records Archival:</strong> Recharges, commissions, and tax invoice logs will remain archived under restricted regulatory storage as required by Indian financial regulations.
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={`mailto:vasavitechsolutions06@gmail.com?subject=${emailSubject}&body=${emailBody}`}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 rounded-xl text-sm transition-colors shadow-sm"
          >
            <Mail className="w-4 h-4" /> Send Confirmation Email
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="sm:w-auto px-6 h-12 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/60 p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xs">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-1">Request Account Deletion</h3>
        <p className="text-sm text-slate-500">
          Fill out this form to submit your account termination request directly to our compliance desk.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Mobile Number & Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs md:text-sm font-semibold text-slate-800 flex items-center gap-1">
              Registered Mobile Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={formData.mobile}
                onChange={(e) => {
                  setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, "") });
                  if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                }}
                className={`w-full h-11 pl-12 pr-4 rounded-xl border bg-white text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
                  errors.mobile
                    ? "border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                    : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                }`}
                placeholder="10 digit mobile"
              />
            </div>
            {errors.mobile && (
              <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.mobile}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs md:text-sm font-semibold text-slate-800 flex items-center gap-1">
              Registered Full Name / Outlet <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              className={`w-full h-11 px-4 rounded-xl border bg-white text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
                errors.fullName
                  ? "border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              }`}
              placeholder="e.g. Ramesh Kumar"
            />
            {errors.fullName && (
              <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
              </p>
            )}
          </div>
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label className="text-xs md:text-sm font-semibold text-slate-800 flex items-center gap-1">
            Registered Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            className={`w-full h-11 px-4 rounded-xl border bg-white text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 ${
              errors.email
                ? "border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            }`}
            placeholder="e.g. user@example.com"
          />
          {errors.email && (
            <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
            </p>
          )}
        </div>

        {/* Reason for Deletion */}
        <div className="space-y-1.5">
          <label className="text-xs md:text-sm font-semibold text-slate-800 flex items-center gap-1">
            Primary Reason for Deletion <span className="text-rose-500">*</span>
          </label>
          <select
            value={formData.reason}
            onChange={(e) => {
              setFormData({ ...formData, reason: e.target.value });
              if (errors.reason) setErrors({ ...errors, reason: undefined });
            }}
            className={`w-full h-11 px-4 rounded-xl border bg-white text-sm text-slate-900 outline-none transition-all ${
              errors.reason
                ? "border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
                : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            }`}
          >
            <option value="">Select a reason...</option>
            <option value="No longer using recharge/bill services">No longer using recharge/bill services</option>
            <option value="Switched to an alternative service provider">Switched to an alternative service provider</option>
            <option value="Privacy or data retention concerns">Privacy or data retention concerns</option>
            <option value="Account security or suspicious activity concern">Account security or suspicious activity concern</option>
            <option value="Closed retail store or commercial business">Closed retail store or commercial business</option>
            <option value="Registered with incorrect details">Registered with incorrect details</option>
            <option value="Other">Other reason</option>
          </select>
          {errors.reason && (
            <p className="text-xs text-rose-600 flex items-center gap-1 mt-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.reason}
            </p>
          )}
        </div>

        {/* Additional Remarks */}
        <div className="space-y-1.5">
          <label className="text-xs md:text-sm font-semibold text-slate-800">
            Additional Feedback or Details <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <textarea
            rows={3}
            value={formData.remarks}
            onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
            placeholder="Tell us if there is anything we could have done better..."
          />
        </div>

        {/* Mandatory Acknowledgments */}
        <div className="space-y-3 pt-2">
          {/* Checkbox 1: Wallet Balance */}
          <div className="p-3.5 rounded-xl border border-amber-200/80 bg-amber-50/40">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.walletAcknowledged}
                onChange={(e) => {
                  setFormData({ ...formData, walletAcknowledged: e.target.checked });
                  if (errors.walletAcknowledged) setErrors({ ...errors, walletAcknowledged: undefined });
                }}
                className="mt-1 h-4 w-4 rounded border-amber-300 text-blue-600 focus:ring-blue-500 flex-shrink-0 cursor-pointer"
              />
              <span className="text-xs md:text-sm text-amber-900 leading-snug">
                <strong>Wallet Balance Settlement:</strong> I confirm that I have checked my A1 Recharge wallet balance and have either exhausted it or arranged refund/settlement prior to submitting this closure request.
              </span>
            </label>
            {errors.walletAcknowledged && (
              <p className="text-xs text-rose-600 flex items-center gap-1 mt-1.5 pl-7 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.walletAcknowledged}
              </p>
            )}
          </div>

          {/* Checkbox 2: Regulatory Retention */}
          <div className="p-3.5 rounded-xl border border-blue-200/80 bg-blue-50/40">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.retentionAcknowledged}
                onChange={(e) => {
                  setFormData({ ...formData, retentionAcknowledged: e.target.checked });
                  if (errors.retentionAcknowledged) setErrors({ ...errors, retentionAcknowledged: undefined });
                }}
                className="mt-1 h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500 flex-shrink-0 cursor-pointer"
              />
              <span className="text-xs md:text-sm text-blue-900 leading-snug">
                <strong>Data Retention Acknowledgment:</strong> I understand that my personal profile and login credentials will be permanently erased, while financial recharge logs, wallet ledgers, and tax invoice records will be retained in restricted archival storage strictly as mandated by Indian statutory regulations.
              </span>
            </label>
            {errors.retentionAcknowledged && (
              <p className="text-xs text-rose-600 flex items-center gap-1 mt-1.5 pl-7 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.retentionAcknowledged}
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-12 md:h-13 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm md:text-base flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing Request...
            </span>
          ) : (
            <>
              <ShieldAlert className="w-4 h-4" />
              Submit Account Deletion Request
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </form>

      {/* Alternative Support Pathway */}
      <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <span>Prefer to speak with an agent directly?</span>
        <div className="flex items-center gap-4">
          <a
            href="mailto:vasavitechsolutions06@gmail.com?subject=Account%20Deletion%20Assistance"
            className="font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5" /> Email Support
          </a>
          <a
            href="tel:+919975600499"
            className="font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
          >
            <Phone className="w-3.5 h-3.5" /> Call 9975600499
          </a>
        </div>
      </div>
    </div>
  );
}
