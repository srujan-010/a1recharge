import { Metadata } from "next";
import { FadeIn } from "@/components/animations/Motion";
import { Zap, CheckCircle2, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Electricity Bill Payments | A1 Recharge",
  description: "Pay electricity bills for all state boards across India with instant settlement and BBPS integration.",
};

export default function ElectricityBillsPage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div className="w-16 h-16 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center mb-8 shadow-sm">
              <Zap className="w-8 h-8" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Bharat Bill Pay <br className="hidden md:block" />Integration
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Accept electricity bill payments for all state boards and private distributors across India. Integrated with BBPS for instant bill fetch and secure settlement.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "100+ Electricity Boards covered",
                "Instant bill fetch using Consumer Number",
                "Official BBPS receipt generation",
                "Zero surcharge on most boards"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/become-partner">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white font-bold shadow-lg shadow-yellow-500/30">
                Start Accepting Bill Payments
              </Button>
            </Link>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="relative">
            <div className="absolute inset-0 bg-yellow-400 rounded-full blur-3xl opacity-10"></div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative z-10">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Key Features</h3>
              <div className="flex flex-col gap-6">
                {[
                  { title: "Pan-India Coverage", desc: "Support for all states including UP, Bihar, Maharashtra, and Karnataka.", color: "text-blue-500", bg: "bg-blue-50" },
                  { title: "Real-time Verification", desc: "Fetch exact bill amount and due date instantly to prevent wrong payments.", color: "text-green-500", bg: "bg-green-50" },
                  { title: "Instant Receipt", desc: "Generate and print BBPS compliant receipts for your customers immediately.", color: "text-purple-500", bg: "bg-purple-50" }
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:shadow-md transition-shadow bg-slate-50">
                    <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center flex-shrink-0`}>
                      <Lightbulb className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </div>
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
