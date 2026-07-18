import { Metadata } from "next";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { Wallet, CheckCircle2, ArrowDownToLine, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Secure Wallet System | A1 Recharge",
  description: "Manage your funds with our secure, instant-load prepaid wallet system designed for high-volume transactions.",
};

export default function WalletPage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center mb-8 shadow-sm">
              <Wallet className="w-8 h-8" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Single Balance <br className="hidden md:block" />Wallet System
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              No need to maintain separate balances for different operators. Load your A1 Recharge wallet once and process all types of transactions seamlessly.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Instant wallet load via UPI, IMPS, NEFT",
                "Automated payment gateway integration",
                "Real-time balance deduction and refund",
                "Detailed transaction passbook"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/become-partner">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold shadow-lg shadow-teal-500/30">
                Create Free Wallet
              </Button>
            </Link>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="grid grid-cols-1 gap-6">
              <StaggerContainer className="flex flex-col gap-4">
                <StaggerItem>
                  <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center gap-6 hover:border-teal-200 transition-colors">
                    <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 text-teal-600">
                      <ArrowDownToLine className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">Instant Loading</h4>
                      <p className="text-slate-500 text-sm">Add money 24/7 without manual approval delays.</p>
                    </div>
                  </div>
                </StaggerItem>
                
                <StaggerItem>
                  <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center gap-6 hover:border-blue-200 transition-colors">
                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-600">
                      <RefreshCw className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">Auto Refunds</h4>
                      <p className="text-slate-500 text-sm">Failed transactions are refunded automatically in seconds.</p>
                    </div>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center gap-6 hover:border-green-200 transition-colors">
                    <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 text-green-600">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-1">Bank-Grade Security</h4>
                      <p className="text-slate-500 text-sm">Your funds are protected with 256-bit encryption.</p>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
