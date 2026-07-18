"use client";

import { HeadphonesIcon, TrendingUp, Rocket } from "lucide-react";
import { FadeIn } from "@/components/animations/Motion";

const BENEFITS = [
  { 
    title: "Priority Support", 
    icon: HeadphonesIcon, 
    text: "Get direct access to our core team for immediate issue resolution. No automated bots, just real help." 
  },
  { 
    title: "Premium Commissions", 
    icon: TrendingUp, 
    text: "Enjoy locked-in, highest commission rates exclusively for our founding partners as we grow together." 
  },
  { 
    title: "Shape the Platform", 
    icon: Rocket, 
    text: "Your feedback directly influences our roadmap. Suggest features and see them built into the platform." 
  }
];

export function Testimonials() {
  return (
    <section className="py-10 md:py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <FadeIn className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <h2 className="text-[10px] md:text-sm font-bold text-blue-600 uppercase tracking-widest mb-2 md:mb-3">Early Partner Program</h2>
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-3 md:mb-6">
            Grow With Us From Day One
          </h3>
          <p className="text-sm md:text-lg text-slate-500 max-w-sm mx-auto md:max-w-none">
            Join our exclusive network of early adopters and get unprecedented access, support, and margins.
          </p>
        </FadeIn>

        {/* Mobile: Horizontal Carousel, Desktop: Grid */}
        <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-8 md:mb-12 pb-6 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {BENEFITS.map((benefit, i) => (
            <div key={i} className="min-w-[85vw] sm:min-w-[60vw] md:min-w-0 snap-center">
              <FadeIn delay={i * 0.1} className="h-full">
                <div className="bg-white p-6 md:p-8 rounded-[18px] md:rounded-3xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <benefit.icon className="w-6 h-6 md:w-7 md:h-7" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-3">{benefit.title}</h4>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">{benefit.text}</p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
        
        <FadeIn delay={0.4} className="text-center">
          <a href="#" className="inline-block text-blue-600 text-sm md:text-base font-bold hover:text-blue-700 transition-colors underline decoration-2 underline-offset-4">
            Apply for Early Access
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
