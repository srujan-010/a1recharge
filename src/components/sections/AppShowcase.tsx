"use client";

import { CheckCircle2, Play, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideUp } from "@/components/animations/Motion";

export function AppShowcase() {
  return (
    <section className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          
          <FadeIn className="relative flex justify-center lg:justify-start order-2 lg:order-1">
            {/* Decoration */}
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            {/* CSS Phone */}
            <div className="relative w-[280px] md:w-[300px] h-[560px] md:h-[600px] bg-slate-900 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl border-[6px] md:border-[8px] border-slate-900 overflow-hidden z-10 md:rotate-[-5deg] hover:rotate-0 transition-transform duration-700 transform scale-90 sm:scale-100 origin-center">
              <div className="absolute top-0 inset-x-0 h-5 md:h-6 bg-slate-900 rounded-b-3xl w-28 md:w-32 mx-auto z-50" />
              
              <div className="absolute inset-0 bg-white pt-10 md:pt-12 p-4 md:p-6 flex flex-col pointer-events-auto">
                <div className="mb-4 md:mb-6">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">Hello, Partner!</h4>
                  <p className="text-xs md:text-sm text-slate-500">Ready to earn today?</p>
                </div>
                
                <div className="bg-gradient-to-r from-primary to-secondary p-4 md:p-5 rounded-xl md:rounded-2xl text-white mb-4 md:mb-6 shadow-lg shadow-primary/20">
                  <p className="text-white/80 text-[10px] md:text-xs mb-1">Today's Earnings</p>
                  <h3 className="text-xl md:text-2xl font-bold">₹ 1,245.50</h3>
                </div>
                
                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center gap-3 md:gap-4 p-2 md:p-3 bg-slate-50 rounded-lg md:rounded-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs md:text-sm">M</div>
                    <div>
                      <p className="text-xs md:text-sm font-semibold">Mobile Recharge</p>
                      <p className="text-[10px] md:text-xs text-slate-500">Tap to start</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 p-2 md:p-3 bg-slate-50 rounded-lg md:rounded-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs md:text-sm">D</div>
                    <div>
                      <p className="text-xs md:text-sm font-semibold">DTH Recharge</p>
                      <p className="text-[10px] md:text-xs text-slate-500">Tap to start</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 p-2 md:p-3 bg-slate-50 rounded-lg md:rounded-xl">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-md md:rounded-lg bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs md:text-sm">W</div>
                    <div>
                      <p className="text-xs md:text-sm font-semibold">Add Money</p>
                      <p className="text-[10px] md:text-xs text-slate-500">Instant load</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Second floating phone (behind) */}
            <div className="hidden lg:block absolute top-20 right-0 lg:right-10 w-[250px] h-[500px] bg-slate-800 rounded-[2.5rem] shadow-xl border-[6px] border-slate-800 overflow-hidden z-0 rotate-[10deg] opacity-60 blur-[2px]">
              <div className="absolute inset-0 bg-slate-100" />
            </div>
          </FadeIn>
          
          <SlideUp className="order-1 lg:order-2 text-center lg:text-left mb-8 lg:mb-0">
            <h2 className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest mb-2 md:mb-3">Power in your pocket</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">
              Manage Your Business <br className="hidden md:block"/> On The Go.
            </h3>
            <p className="text-sm md:text-lg text-slate-600 mb-6 md:mb-8 leading-relaxed max-w-md mx-auto lg:mx-0">
              Download the A1 Recharge partner app to process transactions, check reports, and load your wallet anytime, anywhere.
            </p>
            
            <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8 md:mb-10 max-w-sm mx-auto lg:mx-0 text-left">
              {['Lightning Fast', '100% Secure', 'Easy to Use', 'Live Reports'].map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-accent flex-shrink-0" />
                  <span className="font-semibold text-slate-700 text-[11px] md:text-base">{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-row justify-center lg:justify-start gap-3 md:gap-4">
              <Button size="lg" className="h-12 md:h-14 px-4 md:px-8 rounded-full bg-slate-900 hover:bg-slate-800 text-white gap-2 md:gap-3 flex-1 sm:flex-none">
                <Play className="w-4 h-4 md:w-6 md:h-6" />
                <div className="text-left">
                  <div className="text-[8px] md:text-[10px] leading-tight text-slate-300">GET IT ON</div>
                  <div className="font-bold leading-tight text-xs md:text-sm">Google Play</div>
                </div>
              </Button>
              
              <Button size="lg" variant="outline" className="h-12 md:h-14 px-4 md:px-8 rounded-full border-2 gap-2 md:gap-3 hover:bg-slate-50 flex-1 sm:flex-none">
                <Download className="w-4 h-4 md:w-6 md:h-6 text-primary" />
                <div className="text-left">
                  <div className="text-[8px] md:text-[10px] leading-tight text-slate-500">Download</div>
                  <div className="font-bold leading-tight text-xs md:text-sm">Direct APK</div>
                </div>
              </Button>
            </div>
          </SlideUp>
          
        </div>
      </div>
    </section>
  );
}
