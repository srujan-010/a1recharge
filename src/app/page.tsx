import { Hero } from "@/components/sections/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { CommissionPreview } from "@/components/sections/CommissionPreview";
import { AppShowcasePreview } from "@/components/sections/AppShowcasePreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChoose />
      <CommissionPreview />
      <AppShowcasePreview />
      <Testimonials />
      <CTA />
    </>
  );
}
