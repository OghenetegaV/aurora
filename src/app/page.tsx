import { Hero } from "@/components/Hero";
import { Partners } from "@/components/Partners";
import { Impact } from "@/components/Impact";
import { ProductShowcase } from "@/components/ProductShowcase";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyAurora } from "@/components/WhyAurora";
import { InAction } from "@/components/InAction";
import { Team } from "@/components/Team";
import { FromTheBlog } from "@/components/FromTheBlog";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <Impact />
      <ProductShowcase />
      <HowItWorks />
      <WhyAurora />
      <InAction />
      <Team />
      <FromTheBlog />
      <CTA />
    </>
  );
}
