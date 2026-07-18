"use client";

import { CheckCircle2, TrendingUp, Zap, ShieldCheck, Clock, HeadphonesIcon, Wallet, BarChart3, Fingerprint, Rocket } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

const REASONS = [
  { icon: TrendingUp, title: "Earn More on Every Transaction", desc: "Unlock industry-leading margins that directly impact your bottom line." },
  { icon: Clock, title: "Zero Wait Times", desc: "Experience sub-second processing. No more delayed recharges or frustrated customers." },
  { icon: ShieldCheck, title: "Bank-Grade Trust", desc: "Build customer loyalty knowing every transaction is secured by 256-bit encryption." },
  { icon: Rocket, title: "Scale Effortlessly", desc: "Designed to handle high volumes, helping you grow from a single shop to a multi-retailer network." },
  { icon: Wallet, title: "Manage Funds Easily", desc: "A single, smart wallet for all operators means less hassle and better cash flow." },
  { icon: HeadphonesIcon, title: "Never Work Alone", desc: "Our dedicated support team is available 24/7 to resolve disputes in minutes." },
];

export function WhyChoose() {
  return (
    <section className="py-10 md:py-24 bg-white relative overflow-hidden">
      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16 items-center">
          <div className="text-left md:text-left">
            <FadeIn>
              <h2 className="text-[10px] md:text-sm font-bold text-blue-600 uppercase tracking-widest mb-2 md:mb-3">Partner Benefits</h2>
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-3 md:mb-6 tracking-tight leading-tight">
                Built on Trust, <br className="hidden lg:block"/> Not Just Transactions.
              </h3>
              <p className="text-sm md:text-lg text-slate-500 mb-6 md:mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                As an early-stage startup, we value every single partner. We provide the personalized support and transparent pricing that big corporates simply can't match, ensuring we grow together.
              </p>
              
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-left max-w-sm mx-auto md:mx-0 hidden md:block">
                {['Direct operator connections', 'Automated dispute resolution', 'Real-time earning reports'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          
          <div className="lg:col-span-2">
            <StaggerContainer className="grid grid-cols-2 gap-3 md:gap-6">
              {REASONS.map((reason, i) => (
                <StaggerItem key={i}>
                  <div className="bg-slate-50 p-3 md:p-8 rounded-[18px] md:rounded-3xl shadow-sm border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300 group h-[110px] md:h-full flex flex-col md:block justify-center items-center md:items-start text-center md:text-left">
                    <div className="w-8 h-8 md:w-12 md:h-12 rounded-[10px] md:rounded-2xl bg-white flex items-center justify-center text-slate-600 mb-2 md:mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm shrink-0">
                      <reason.icon className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <h4 className="font-bold text-[11px] md:text-lg text-slate-900 mb-0 md:mb-2 leading-tight line-clamp-2 md:line-clamp-none">{reason.title}</h4>
                    <p className="hidden md:block text-sm text-slate-500 leading-relaxed">{reason.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
