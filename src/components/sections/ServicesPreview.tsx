"use client";

import { Smartphone, MonitorPlay, Zap, Gift, Wallet, TrendingUp, ArrowRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import Link from "next/link";

const SERVICES = [
  {
    icon: Smartphone,
    title: "Mobile Recharge",
    description: "Instant top-ups for all major operators.",
    href: "/services/mobile-recharge",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: MonitorPlay,
    title: "DTH Recharge",
    description: "Seamless DTH plans and plan fetch.",
    href: "/services/dth-recharge",
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    icon: Zap,
    title: "Electricity Bills",
    description: "BBPS integrated fast settlements.",
    href: "/services/electricity-bills",
    color: "text-yellow-600",
    bg: "bg-yellow-50"
  },
  {
    icon: Gift,
    title: "Gift Cards",
    description: "Google Play and premium vouchers.",
    href: "/services/gift-cards",
    color: "text-red-600",
    bg: "bg-red-50"
  },
  {
    icon: Wallet,
    title: "Wallet System",
    description: "One balance for all transactions.",
    href: "/services/wallet",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  {
    icon: TrendingUp,
    title: "High Commissions",
    description: "Competitive margins designed for early partners.",
    href: "/commission",
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  },
];

export function ServicesPreview() {
  return (
    <section className="py-10 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <FadeIn className="text-center max-w-2xl mx-auto mb-8 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-2 md:mb-4 tracking-tight">
            Everything you need to <br className="hidden md:block" />grow your business.
          </h2>
          <p className="text-slate-500 text-sm md:text-lg">
            One secure platform to offer all digital services and build long-term relationships with us.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {SERVICES.map((service, i) => (
            <StaggerItem key={i}>
              <Link href={service.href} className="group block h-full">
                <div className="p-4 md:p-6 rounded-[18px] md:rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 bg-white transition-all duration-300 hover:-translate-y-1 flex flex-col h-[130px] md:h-full relative overflow-hidden">
                  
                  {/* Icon */}
                  <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-5 ${service.bg} ${service.color}`}>
                    <service.icon className="w-4 h-4 md:w-6 md:h-6" />
                  </div>
                  
                  {/* Title */}
                  <h4 className="text-xs md:text-xl font-bold text-slate-900 mb-1 md:mb-2 line-clamp-1">{service.title}</h4>
                  
                  {/* Description (Hidden on small mobile, visible on desktop or simplified) */}
                  <p className="text-slate-500 text-[10px] md:text-sm mb-0 md:mb-6 flex-grow line-clamp-2 md:line-clamp-none leading-snug">
                    {service.description}
                  </p>
                  
                  {/* Desktop Learn More */}
                  <div className="hidden md:flex items-center text-sm font-bold text-blue-600 group-hover:text-blue-700 transition-colors mt-auto">
                    Learn More 
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                  
                  {/* Mobile Arrow overlay */}
                  <div className="md:hidden absolute bottom-3 right-3 text-slate-300 group-hover:text-blue-500 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
        
        <FadeIn delay={0.4} className="mt-8 md:mt-12 text-center">
          <Link href="/services" className="inline-flex items-center justify-center h-12 md:h-12 px-6 md:px-8 rounded-[18px] md:rounded-full bg-slate-900 text-white text-sm md:text-base font-bold hover:bg-slate-800 transition-colors shadow-lg">
            View All Services
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
