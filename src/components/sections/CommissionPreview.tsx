"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { TrendingUp, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CommissionPreview() {
  return (
    <section className="py-10 md:py-24 bg-slate-50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full blur-[100px] opacity-10" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-500 rounded-full blur-[100px] opacity-10" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 rounded-full bg-blue-100/50 border border-blue-200 text-blue-700 font-semibold text-[10px] md:text-xs mb-4 md:mb-6">
              <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4" />
              Maximize Your Revenue
            </div>
            
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-3 md:mb-6 tracking-tight leading-tight">
              Transparent, Honest <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">
                Commission Rates
              </span>
            </h2>
            
            <p className="text-sm md:text-lg text-slate-600 mb-6 md:mb-8 leading-relaxed max-w-lg">
              Stop settling for low margins. As an early partner with A1 Recharge, you get competitive payouts with zero hidden fees and instant settlement on every successful transaction.
            </p>

            <Link href="/commission" className="hidden lg:inline-block">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-xl shadow-slate-900/20 group">
                View Full Commission Structure
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </FadeIn>

          <StaggerContainer className="grid gap-3 md:gap-6">
            <StaggerItem>
              <div className="bg-white p-4 md:p-8 rounded-[18px] md:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center md:items-start gap-4 md:gap-6 hover:border-blue-200 hover:shadow-xl transition-all duration-300">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-slate-900 mb-0.5 md:mb-2">Competitive Margins</h3>
                  <p className="text-[11px] md:text-sm text-slate-500 leading-snug md:leading-relaxed">Earn fair and competitive commissions across all major operators.</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white p-4 md:p-8 rounded-[18px] md:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center md:items-start gap-4 md:gap-6 hover:border-green-200 hover:shadow-xl transition-all duration-300">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-slate-900 mb-0.5 md:mb-2">Instant Settlement</h3>
                  <p className="text-[11px] md:text-sm text-slate-500 leading-snug md:leading-relaxed">Your commission is instantly credited to your wallet.</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white p-4 md:p-8 rounded-[18px] md:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center md:items-start gap-4 md:gap-6 hover:border-purple-200 hover:shadow-xl transition-all duration-300">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-slate-900 mb-0.5 md:mb-2">100% Transparent</h3>
                  <p className="text-[11px] md:text-sm text-slate-500 leading-snug md:leading-relaxed">Zero hidden charges and fully transparent passbooks.</p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
          
          {/* Mobile CTA */}
          <div className="mt-4 lg:hidden text-center">
            <Link href="/commission">
              <Button size="lg" className="w-full h-12 rounded-xl bg-slate-900 text-white font-bold shadow-xl shadow-slate-900/20 group text-sm">
                View Full Commission Structure
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
