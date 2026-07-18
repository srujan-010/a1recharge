import { Metadata } from "next";
import { Commission } from "@/components/sections/Commission";

export const metadata: Metadata = {
  title: "Commission Structure | A1 Recharge",
  description: "View our transparent and competitive commission rates for Mobile Recharge, DTH, and Utility Payments.",
};

export default function CommissionPage() {
  return (
    <div className="pb-20">
      <Commission />
    </div>
  );
}
