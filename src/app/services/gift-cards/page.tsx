import { Metadata } from "next";
import { FadeIn } from "@/components/animations/Motion";
import { Gift, CheckCircle2, PlaySquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gift Cards & Vouchers | A1 Recharge",
  description: "Sell Google Play gift cards and premium digital vouchers to your customers.",
};

export default function GiftCardsPage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mb-8 shadow-sm">
              <Gift className="w-8 h-8" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Premium Digital <br className="hidden md:block" />Gift Cards
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Unlock a new revenue stream. Sell Google Play gift cards and digital vouchers directly to gamers and digital consumers with instant PIN generation.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Instant delivery of 16-digit redeem code",
                "Denominations from ₹10 to ₹5000",
                "High demand among gamers & youth",
                "Zero inventory cost for retailers"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/become-partner">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold shadow-lg shadow-red-500/30">
                Start Selling Gift Cards
              </Button>
            </Link>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="relative">
            <div className="absolute inset-0 bg-red-500 rounded-full blur-3xl opacity-10"></div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <PlaySquare className="w-12 h-12 text-slate-800" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Google Play Recharge</h3>
              <p className="text-slate-600 mb-8">The most requested digital voucher in India.</p>
              
              <div className="w-full bg-slate-900 rounded-2xl p-6 text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500 rounded-full blur-2xl opacity-20 -mr-10 -mt-10"></div>
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <span className="text-white font-bold">Google Play</span>
                  <span className="text-red-400 font-extrabold text-xl">₹500</span>
                </div>
                <div className="bg-slate-800 rounded-xl p-4 font-mono text-center tracking-widest text-white relative z-10">
                  XXXX-XXXX-XXXX-XXXX
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
