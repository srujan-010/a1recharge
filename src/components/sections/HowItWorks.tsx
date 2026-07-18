"use client";

import { UserPlus, ShieldCheck, Wallet, Smartphone, IndianRupee } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

const STEPS = [
  { icon: UserPlus, title: "Register", desc: "Sign up with your basic details and store information in minutes." },
  { icon: ShieldCheck, title: "Verify KYC", desc: "Complete digital KYC verification for enhanced security and limits." },
  { icon: Wallet, title: "Add Balance", desc: "Load your wallet instantly using UPI, NEFT, or IMPS." },
  { icon: Smartphone, title: "Start Recharging", desc: "Begin offering services to your customers immediately." },
  { icon: IndianRupee, title: "Earn Commission", desc: "Get instant commission credited to your wallet on every successful transaction." },
];

export function HowItWorks() {
  return (
    <section className="py-12 md:py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-slate-900 to-slate-900" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-10 md:mb-20">
          <h2 className="text-xs md:text-sm font-bold text-accent uppercase tracking-widest mb-2 md:mb-3">Simple Process</h2>
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-4 md:mb-6 tracking-tight">
            Start Earning in 5 Easy Steps
          </h3>
        </FadeIn>

        <div className="max-w-5xl mx-auto relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -translate-y-1/2 z-0" />
          
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-4 relative z-10">
            {STEPS.map((step, i) => (
              <StaggerItem key={i} className={`flex flex-col items-center text-center group ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
                <div className="relative mb-3 md:mb-6">
                  {/* Glowing effect behind icon */}
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg md:blur-xl group-hover:bg-primary/40 transition-colors duration-500" />
                  
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-slate-800 border-2 border-slate-700 group-hover:border-primary flex items-center justify-center relative z-10 transition-all duration-300 shadow-xl shadow-black/50 group-hover:scale-110 group-hover:shadow-primary/30">
                    <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center text-[10px] md:text-sm font-bold border-2 md:border-4 border-slate-900">
                      {i + 1}
                    </span>
                    <step.icon className="w-5 h-5 md:w-8 md:h-8 text-slate-300 group-hover:text-white transition-colors" />
                  </div>
                </div>
                <h4 className="text-[11px] md:text-xl font-bold mb-1 md:mb-3 leading-tight">{step.title}</h4>
                <p className="text-slate-400 text-[9px] md:text-sm leading-relaxed max-w-[140px] md:max-w-none mx-auto line-clamp-2 md:line-clamp-none">{step.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
