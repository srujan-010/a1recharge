"use client";

import { Store, Users, Briefcase, UserCheck, GraduationCap } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

const BENEFITS = [
  { icon: Store, title: "Retailers", desc: "Turn your shop into a digital hub. Increase footfall and daily income.", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Users, title: "Distributors", desc: "Build and manage a large network of retailers with automated commission distribution.", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: Briefcase, title: "Businesses", desc: "Integrate recharge services into your existing workflow through our APIs.", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: UserCheck, title: "Agents", desc: "Start a zero-investment digital business and earn passive income daily.", color: "text-green-500", bg: "bg-green-50" },
  { icon: GraduationCap, title: "Students", desc: "Start a part-time digital earning business with minimal setup.", color: "text-pink-500", bg: "bg-pink-50" },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-12 md:py-24 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <FadeIn className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <h2 className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest mb-2 md:mb-3">Who Can Join?</h2>
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">
            A Platform For Everyone
          </h3>
          <p className="text-sm md:text-lg text-slate-500 max-w-lg mx-auto">
            Whether you run a small shop or a large distribution network, A1 Recharge provides the exact tools you need to grow.
          </p>
        </FadeIn>

        <StaggerContainer className="flex flex-wrap justify-center gap-3 md:gap-6">
          {BENEFITS.map((benefit, i) => (
            <StaggerItem key={i} className="w-[calc(50%-6px)] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <div className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col items-center text-center md:items-start md:text-left">
                <div className={`w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl ${benefit.bg} ${benefit.color} flex items-center justify-center mb-3 md:mb-6`}>
                  <benefit.icon className="w-5 h-5 md:w-8 md:h-8" />
                </div>
                <h4 className="text-sm md:text-2xl font-bold text-slate-800 mb-1 md:mb-3">{benefit.title}</h4>
                <p className="text-[10px] md:text-base text-slate-600 leading-relaxed md:line-clamp-none line-clamp-3">{benefit.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
