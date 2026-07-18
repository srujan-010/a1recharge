import { Metadata } from "next";
import { FadeIn } from "@/components/animations/Motion";
import { Smartphone, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mobile Recharge Services | A1 Recharge",
  description: "Offer prepaid and postpaid mobile recharges for all major operators in India with A1 Recharge.",
};

export default function MobileRechargePage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-8 shadow-sm">
              <Smartphone className="w-8 h-8" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Instant Mobile <br className="hidden md:block" />Recharge Services
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Empower your retail business by offering instant mobile recharges for all major operators in India. Experience 99.9% success rates and earn the highest commissions in the market.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Supports Jio, Airtel, VI, and BSNL",
                "Both Prepaid and Postpaid options",
                "Automated plan fetch and R-Offer support",
                "Instant commission settlement"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/become-partner">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/30">
                Start Offering Mobile Recharge
              </Button>
            </Link>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="relative">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-10"></div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative z-10">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Supported Operators</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Jio", color: "text-red-500", bg: "bg-red-50" },
                  { name: "Airtel", color: "text-red-600", bg: "bg-red-50" },
                  { name: "Vodafone Idea (VI)", color: "text-orange-500", bg: "bg-orange-50" },
                  { name: "BSNL", color: "text-blue-500", bg: "bg-blue-50" }
                ].map((op, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-full ${op.bg} flex items-center justify-center`}>
                      <Zap className={`w-5 h-5 ${op.color}`} />
                    </div>
                    <span className="font-semibold text-slate-700">{op.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
