import { Metadata } from "next";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { CheckCircle2, Users, ShieldCheck, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | A1 Recharge",
  description: "Learn more about A1 Recharge, India's most trusted B2B multi-recharge platform.",
};

const stats = [
  { label: "Fast Onboarding", value: "🚀" },
  { label: "Secure Platform", value: "100%" },
  { label: "Active Operators", value: "10+" },
  { label: "Support", value: "24/7" },
];

export default function AboutPage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">About A1 Recharge</h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              We are on a mission to empower retailers and distributors across India by providing a single, unified platform for all digital payment and recharge services.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <FadeIn direction="right">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-3xl blur-2xl opacity-20 transform -rotate-6"></div>
              <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Our Team" className="relative rounded-3xl shadow-2xl object-cover h-[400px] w-full" />
            </div>
          </FadeIn>

          <div>
            <FadeIn direction="left">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Powered by Vasavi Tech Solutions, A1 Recharge is a premium B2B fintech platform designed to make digital transactions seamless, fast, and highly profitable for businesses of all sizes.
              </p>
              <ul className="space-y-4">
                {[
                  "Transparent and competitive commission rates",
                  "Reliable uptime with instant processing",
                  "Bank-grade security encryption",
                  "Dedicated 24/7 partner support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-slate-100 hover:border-blue-200 transition-colors">
                <h3 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-2">{stat.value}</h3>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
