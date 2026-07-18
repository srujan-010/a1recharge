"use client";

import { Smartphone, MonitorPlay, Zap, Gift, Wallet, TrendingUp } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";

const SERVICES = [
  {
    icon: Smartphone,
    title: "Mobile Recharge",
    description: "Recharge all major prepaid and postpaid operators instantly including Airtel, Jio, VI, and BSNL.",
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    shadow: "shadow-blue-500/20"
  },
  {
    icon: MonitorPlay,
    title: "DTH Recharge",
    description: "Recharge leading DTH providers like Tata Play, Airtel Digital TV, Dish TV, Sun Direct, and d2h.",
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    shadow: "shadow-purple-500/20"
  },
  {
    icon: Zap,
    title: "Electricity Bill Payments",
    description: "Pay electricity bills for multiple state electricity boards quickly, securely, and seamlessly.",
    color: "bg-yellow-500",
    lightColor: "bg-yellow-50",
    shadow: "shadow-yellow-500/20"
  },
  {
    icon: Gift,
    title: "Google Play Gift Cards",
    description: "Purchase and redeem Google Play gift cards instantly for gaming and digital content.",
    color: "bg-red-500",
    lightColor: "bg-red-50",
    shadow: "shadow-red-500/20"
  },
  {
    icon: Wallet,
    title: "Wallet System",
    description: "Instant wallet loading, real-time balance tracking, and 100% secure automated transactions.",
    color: "bg-green-500",
    lightColor: "bg-green-50",
    shadow: "shadow-green-500/20"
  },
  {
    icon: TrendingUp,
    title: "Commission Wallet",
    description: "Track today's earnings, monthly earnings, and lifetime earnings with detailed live reporting.",
    color: "bg-indigo-500",
    lightColor: "bg-indigo-50",
    shadow: "shadow-indigo-500/20"
  },
];

export function Services() {
  return (
    <section id="services" className="py-12 md:py-24 bg-white relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6">
        <FadeIn className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <h2 className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest mb-2 md:mb-3">Our Services</h2>
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">
            One Platform. <br className="hidden md:block" />Unlimited Possibilities.
          </h3>
          <p className="text-sm md:text-lg text-slate-500 max-w-lg mx-auto">
            We are actively expanding our direct operator connections to provide you with the most reliable digital top-up services.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          {SERVICES.map((service, i) => (
            <StaggerItem key={i}>
              <div className="group relative p-4 md:p-8 rounded-2xl md:rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 md:hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-center items-start md:block">
                {/* Background Hover Effect */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 ${service.lightColor} transition-opacity duration-500 -z-10`} />
                
                <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center text-white mb-3 md:mb-6 shadow-lg ${service.color} ${service.shadow} group-hover:scale-110 transition-transform duration-500`}>
                  <service.icon className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                
                <h4 className="text-xs md:text-xl font-bold text-slate-900 mb-1 md:mb-3">{service.title}</h4>
                <p className="hidden md:block text-slate-500 leading-relaxed group-hover:text-slate-700 transition-colors">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
