"use client";

import { Zap, History, Wallet, FileText, Bell, Lock, Activity, IndianRupee, PieChart, CheckSquare, Gift, Code } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

const FEATURES = [
  { icon: Zap, label: "Instant Recharge" },
  { icon: History, label: "Recharge History" },
  { icon: Wallet, label: "Wallet" },
  { icon: FileText, label: "Reports" },
  { icon: Bell, label: "Notifications" },
  { icon: Lock, label: "Secure Login" },
  { icon: Activity, label: "Live Tracking" },
  { icon: IndianRupee, label: "Daily Earnings" },
  { icon: PieChart, label: "Analytics" },
  { icon: CheckSquare, label: "Settlement Reports" },
  { icon: Gift, label: "Referral Program" },
  { icon: Code, label: "API Integration" },
];

export function FeaturesGrid() {
  return (
    <section className="py-12 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <FadeIn className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <h2 className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest mb-2 md:mb-3">Feature Packed</h2>
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">
            Everything you need. <br className="hidden md:block"/> Nothing you don't.
          </h3>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto">
          {FEATURES.map((feature, i) => (
            <StaggerItem key={i}>
              <div className="flex items-center gap-2 md:gap-4 p-2 md:p-4 rounded-xl md:rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors flex-shrink-0">
                  <feature.icon className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="font-semibold text-[10px] md:text-base text-slate-700 group-hover:text-slate-900 transition-colors leading-tight">
                  {feature.label}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
