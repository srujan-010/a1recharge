import { Metadata } from "next";
import Link from "next/link";
import { 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  ShieldCheck, 
  Smartphone, 
  Sparkles, 
  HelpCircle,
  ArrowRight,
  Zap,
  TrendingUp,
  Lock,
  History,
  Shield,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

export const metadata: Metadata = {
  title: "A1 Recharge Mobile App | Coming Soon to Google Play",
  description: "The A1 Recharge mobile application has been successfully developed and is currently undergoing Google Play Store verification. Coming soon to Google Play.",
};

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="currentColor"
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a2.37 2.37 0 0 1-.61-1.63V3.444c0-.624.225-1.2.609-1.63zm11.597 8.773l2.806-2.806-11.83-6.83a2.35 2.35 0 0 0-1.166-.341l10.19 9.977zm0 2.826L5.01 23.39c.368.1.766.07 1.166-.16l11.83-6.83-2.8-2.807zm1.414-1.413l3.528 2.037c1.137.657 1.137 1.727 0 2.384l-2.115 1.22-2.827-2.827 1.414-2.814z" />
    </svg>
  );
}

export default function DownloadAppPage() {
  const statusSteps = [
    {
      title: "Application Development",
      status: "Completed",
      description: "Core app build & feature implementation complete",
      icon: CheckCircle2,
      badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      iconStyle: "text-emerald-600 bg-emerald-100/70",
      symbol: "✓",
    },
    {
      title: "Testing",
      status: "Completed",
      description: "Security, transaction speed & stability tests passed",
      icon: CheckCircle2,
      badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      iconStyle: "text-emerald-600 bg-emerald-100/70",
      symbol: "✓",
    },
    {
      title: "Google Play Verification",
      status: "In Progress",
      description: "Under active review & publishing verification by Google Play",
      icon: RefreshCw,
      badgeStyle: "bg-amber-50 text-amber-800 border-amber-300/80 animate-pulse",
      iconStyle: "text-amber-600 bg-amber-100/80",
      symbol: "⟳",
      spin: true,
    },
    {
      title: "Public Download",
      status: "Coming Soon",
      description: "Official play store download link will be activated here",
      icon: Clock,
      badgeStyle: "bg-slate-100 text-slate-700 border-slate-200",
      iconStyle: "text-slate-500 bg-slate-100",
      symbol: "◷",
    },
  ];

  return (
    <div className="pt-6 md:pt-12 pb-16 md:pb-24 overflow-hidden bg-slate-50/50">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Status Information Column */}
          <div className="lg:col-span-7">
            <FadeIn>
              <div>
                {/* Upper Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 font-semibold text-xs md:text-sm mb-6 border border-blue-200/80 shadow-xs">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>A1 Recharge Mobile App</span>
                </div>
                
                {/* Main Heading */}
                <h1 className="text-3xl md:text-5xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.15]">
                  Coming Soon to <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500">
                    Google Play
                  </span>
                </h1>
                
                {/* Descriptive Text */}
                <div className="space-y-4 text-slate-600 text-base md:text-lg leading-relaxed mb-8">
                  <p>
                    The A1 Recharge mobile application has been successfully developed and is currently undergoing Google Play Store verification.
                  </p>
                  <p className="text-slate-600/90 text-sm md:text-base">
                    We are completing the final verification and publishing process to ensure a secure and reliable experience for our users.
                  </p>
                  <p className="text-slate-600/90 text-sm md:text-base font-medium text-slate-700">
                    The official download link will be available here once the application is approved and published on Google Play.
                  </p>
                </div>

                {/* Status Timeline / Card Section */}
                <div className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-8 border border-slate-200/80 shadow-sm mb-8">
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                    <div>
                      <h2 className="text-lg md:text-xl font-bold text-slate-900">Application Release Status</h2>
                      <p className="text-xs md:text-sm text-slate-500 mt-0.5">Real-time status updates on our Google Play launch</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Official Release
                    </div>
                  </div>

                  <StaggerContainer className="space-y-4">
                    {statusSteps.map((step, idx) => {
                      const IconComponent = step.icon;
                      return (
                        <StaggerItem key={idx}>
                          <div className="flex items-start sm:items-center justify-between gap-3 p-3.5 md:p-4 rounded-xl md:rounded-2xl bg-slate-50/80 hover:bg-slate-50 border border-slate-100 transition-colors">
                            <div className="flex items-start sm:items-center gap-3 md:gap-4 min-w-0">
                              <div className={`w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center shrink-0 ${step.iconStyle}`}>
                                <IconComponent className={`w-5 h-5 ${step.spin ? "animate-spin" : ""}`} />
                              </div>
                              <div className="min-w-0">
                                <h3 className="text-sm md:text-base font-bold text-slate-900 leading-snug truncate">
                                  {step.title}
                                </h3>
                                <p className="text-xs md:text-sm text-slate-500 leading-relaxed truncate sm:whitespace-normal">
                                  {step.description}
                                </p>
                              </div>
                            </div>
                            <span className={`inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full text-xs font-bold border shrink-0 ${step.badgeStyle}`}>
                              <span>{step.symbol}</span>
                              <span>{step.status}</span>
                            </span>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerContainer>
                </div>

                {/* Call To Action - Disabled Button */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="h-14 md:h-16 px-8 rounded-xl md:rounded-2xl bg-slate-200/90 text-slate-500 font-bold text-base md:text-lg flex items-center justify-center gap-3 cursor-not-allowed border border-slate-300/80 shadow-xs select-none transition-all opacity-95"
                    >
                      <GooglePlayIcon className="w-5 h-5 md:w-6 md:h-6 text-slate-500 shrink-0" />
                      <span>Google Play — Coming Soon</span>
                    </button>
                  </div>

                  {/* Informational helper text */}
                  <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 pt-1">
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Once the verification process is completed, the official Google Play download link will be available here.</span>
                  </div>
                </div>

                {/* Support Card - Clean link to contact page */}
                <div className="mt-8 p-4 md:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Have questions about the app launch?</p>
                      <p className="text-xs text-slate-500 mt-0.5">Our support team is ready to assist existing and new partners.</p>
                    </div>
                  </div>
                  <Link 
                    href="/contact" 
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-200/80 shrink-0"
                  >
                    Contact Support <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>
            </FadeIn>
          </div>

          {/* Right Preview Showcase Column */}
          <div className="lg:col-span-5">
            <FadeIn direction="left" delay={0.2} className="relative">
              {/* Background Glows */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[450px] h-[350px] md:h-[450px] bg-blue-500/10 rounded-full blur-[90px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] md:w-[300px] h-[250px] md:h-[300px] bg-cyan-400/10 rounded-full blur-[70px] pointer-events-none" />

              {/* Card Wrapper around Mockup */}
              <div className="bg-white rounded-3xl p-4 md:p-6 border border-slate-200/80 shadow-lg relative z-10">
                {/* Card Top Banner */}
                <div className="mb-4 flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                    </span>
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Verification Stage</span>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                    Google Play Review
                  </span>
                </div>

                {/* Phone Frame */}
                <div className="relative w-full max-w-[300px] md:max-w-[320px] mx-auto">
                  <div className="relative rounded-[2.5rem] bg-slate-900 p-2.5 md:p-3 shadow-2xl ring-1 ring-slate-800">
                    {/* Notch / Dynamic Island */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-20"></div>

                    {/* Phone Screen Content */}
                    <div className="rounded-[2rem] overflow-hidden bg-slate-50 aspect-[9/19] relative flex flex-col">
                      
                      {/* Status Bar */}
                      <div className="h-10 w-full flex justify-between items-center px-5 pt-1 text-[10px] font-semibold text-slate-800 bg-white border-b border-slate-100">
                        <span>9:41</span>
                        <div className="flex gap-1 items-center">
                          <div className="w-3.5 h-2.5 flex items-end gap-[1px]">
                            <div className="w-0.5 h-1 bg-slate-800 rounded-xs"></div>
                            <div className="w-0.5 h-1.5 bg-slate-800 rounded-xs"></div>
                            <div className="w-0.5 h-2 bg-slate-800 rounded-xs"></div>
                            <div className="w-0.5 h-2.5 bg-slate-800 rounded-xs"></div>
                          </div>
                        </div>
                      </div>

                      {/* App Interface Header */}
                      <div className="bg-white px-4 pt-2 pb-3 shadow-xs border-b border-slate-100">
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-extrabold text-xs">
                              A1
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-medium leading-none">Welcome back</p>
                              <p className="text-xs font-bold text-slate-900 leading-tight">Partner Retailer</p>
                            </div>
                          </div>
                          <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                            <History className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Balance Card */}
                        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-xl p-3.5 text-white shadow-sm border border-slate-800">
                          <div className="flex justify-between items-center mb-1">
                            <p className="text-slate-400 text-[9px] font-semibold uppercase tracking-wider">Main Balance</p>
                            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/50">Active</span>
                          </div>
                          <h3 className="text-xl font-black tracking-tight mb-2">₹ 12,850.00</h3>
                          <div className="flex gap-1.5">
                            <div className="flex-1 bg-white/10 rounded-md py-1 text-[9px] font-bold flex items-center justify-center gap-1">
                              <ArrowUpRight className="w-2.5 h-2.5 text-emerald-400" /> Add Funds
                            </div>
                            <div className="flex-1 bg-white/10 rounded-md py-1 text-[9px] font-bold flex items-center justify-center gap-1">
                              <ArrowDownLeft className="w-2.5 h-2.5 text-blue-400" /> Reports
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Services */}
                      <div className="p-3 space-y-3 flex-1 bg-slate-50/80">
                        <div className="bg-amber-50/90 border border-amber-200/80 rounded-xl p-2.5 text-center">
                          <p className="text-[10px] font-bold text-amber-900">Official Mobile App</p>
                          <p className="text-[9px] text-amber-700 mt-0.5">Under Play Store verification process</p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-slate-800 mb-2">Retailer Services</p>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-white p-2 rounded-xl border border-slate-200/60 shadow-2xs flex flex-col items-center text-center">
                              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                                <Smartphone className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-[9px] font-bold text-slate-700">Recharge</span>
                            </div>
                            <div className="bg-white p-2 rounded-xl border border-slate-200/60 shadow-2xs flex flex-col items-center text-center">
                              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                                <TrendingUp className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-[9px] font-bold text-slate-700">Commission</span>
                            </div>
                            <div className="bg-white p-2 rounded-xl border border-slate-200/60 shadow-2xs flex flex-col items-center text-center">
                              <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-1">
                                <Shield className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-[9px] font-bold text-slate-700">AEPS</span>
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                </div>

                {/* Feature Pills */}
                <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 font-semibold text-slate-700">
                    <Zap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Instant Recharges</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 font-semibold text-slate-700">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Live Commission</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 font-semibold text-slate-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>Secure Biometric</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 font-semibold text-slate-700">
                    <Lock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Encrypted Data</span>
                  </div>
                </div>

              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </div>
  );
}

