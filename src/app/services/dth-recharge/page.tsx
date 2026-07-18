import { Metadata } from "next";
import { FadeIn } from "@/components/animations/Motion";
import { MonitorPlay, CheckCircle2, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DTH Recharge Services | A1 Recharge",
  description: "Offer DTH recharges for Tata Play, Airtel Digital TV, Dish TV, and more with A1 Recharge.",
};

export default function DthRechargePage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mb-8 shadow-sm">
              <MonitorPlay className="w-8 h-8" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Seamless DTH <br className="hidden md:block" />Recharge Solutions
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Never let your customers miss their favorite shows. Provide instant DTH recharges with automated customer info fetch and exact plan details.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "All major DTH providers supported",
                "Customer Name & Balance fetch",
                "Special offer checking for customers",
                "Highest margins on every transaction"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/become-partner">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold shadow-lg shadow-purple-500/30">
                Start Offering DTH Recharge
              </Button>
            </Link>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="relative">
            <div className="absolute inset-0 bg-purple-500 rounded-full blur-3xl opacity-10"></div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative z-10">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Supported Providers</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "Tata Play", color: "text-purple-600", bg: "bg-purple-50" },
                  { name: "Airtel Digital TV", color: "text-red-500", bg: "bg-red-50" },
                  { name: "Dish TV", color: "text-orange-500", bg: "bg-orange-50" },
                  { name: "Sun Direct", color: "text-yellow-500", bg: "bg-yellow-50" },
                  { name: "d2h", color: "text-blue-500", bg: "bg-blue-50" }
                ].map((op, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-full ${op.bg} flex items-center justify-center`}>
                      <Tv className={`w-5 h-5 ${op.color}`} />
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
