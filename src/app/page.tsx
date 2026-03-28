import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { landingPageData } from "@/data/landing";

/**
 * Landing page — composes all sections in order.
 * Data is sourced from /src/data/landing.ts and passed down as props.
 */
export default function LandingPage() {
  const { nav, hero, features, pricing, testimonials, footer } = landingPageData;

  return (
    <>
      <Nav {...nav} />
      <main>
        <Hero {...hero} />
        <Features {...features} />
        <Pricing {...pricing} />
        <Testimonials {...testimonials} />
      </main>
      <Footer {...footer} />
    </>
  );
}
