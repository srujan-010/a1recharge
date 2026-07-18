"use client";

import { ChevronRight, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, SlideUp } from "@/components/animations/Motion";

export function CTA() {
  return (
    <section className="py-8 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-slate-900 px-4 py-10 md:px-6 md:py-20 text-center">
          {/* Animated Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-primary rounded-full blur-[80px] md:blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-secondary rounded-full blur-[80px] md:blur-[120px]" />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl md:text-6xl font-extrabold text-white mb-3 md:mb-6 tracking-tight leading-[1.1]">
                Ready to Grow Your <br className="hidden md:block" /> Recharge Business?
              </h2>
              <p className="text-[13px] md:text-xl text-slate-300 mb-6 md:mb-10 leading-relaxed max-w-2xl mx-auto">
                Be part of the next big thing in digital payments. Join our early partner network and start your journey towards financial growth today.
              </p>
            </FadeIn>
            
            <SlideUp delay={0.2} className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Button size="lg" className="rounded-[18px] md:rounded-full bg-white hover:bg-slate-100 text-slate-900 shadow-xl shadow-white/10 h-[52px] md:h-14 px-6 md:px-8 text-sm md:text-lg group">
                Become a Partner
                <ChevronRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-[18px] md:rounded-full h-[52px] md:h-14 px-6 md:px-8 text-sm md:text-lg border-2 border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-white group backdrop-blur-sm">
                <Smartphone className="mr-2 w-4 h-4 md:w-5 md:h-5 group-hover:animate-bounce" />
                Download App
              </Button>
            </SlideUp>
            
            <FadeIn delay={0.4} className="mt-6 md:mt-12 text-slate-400 text-[10px] md:text-sm font-medium">
              Early Access • Instant Approval • Free Setup
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
