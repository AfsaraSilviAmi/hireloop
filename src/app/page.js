import Banner from "@/components/Banner";
import CtaSection from "@/components/CtaSection";
import PricingSection from "@/components/PricingSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
     <Banner></Banner>
     <PricingSection></PricingSection>
     <CtaSection></CtaSection>
    </div>
  );
}
