import { Suspense, lazy } from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "./HeroSection";
import type { ScrollCarouselItem } from "../../components/ScrollCarousel";
import phase1Img from "../../assets/FoxESS/phase-01-assessment.webp";
import phase2Img from "../../assets/FoxESS/phase-02-design.webp";
import phase3Img from "../../assets/FoxESS/phase-03-installation.webp";
import phase4Img from "../../assets/FoxESS/phase-04-commissioning.webp";
import showcaseComplete from "../../assets/FoxESS/showcase-complete.webp";

const WhyFoxessSection = lazy(() => import("./WhyFoxessSection"));
const InstallationExperienceSection = lazy(() => import("./InstallationExperienceSection"));
const ExpertsBanner = lazy(() => import("./ExpertsBanner"));
const Products = lazy(() => import("./Products"));
const MarqueeBelt = lazy(() => import("./MarqueeBelt"));
const SolarCalculator = lazy(() => import("./SolarCalculator"));
const PackagesSection = lazy(() => import("./PackagesSection"));
const InquirySection = lazy(() => import("./InquirySection"));
const Process = lazy(() => import("./Process"));
const ScrollCarousel = lazy(() => import("../../components/ScrollCarousel"));
const BatterySection = lazy(() => import("./BatterySection"));
const WhyUsSection = lazy(() => import("./WhyUsSection"));
const TestimonialsSection = lazy(() => import("./TestimonialsSection"));
const ConsultationSection = lazy(() => import("./ConsultationSection"));
const BrandPartnersSection = lazy(() => import("./BrandPartnersSection"));

const JOURNEY_CAROUSEL_ITEMS: ScrollCarouselItem[] = [
  {
    title: "Consultation",
    description:
      "We assess your household electricity bills, usage patterns and existing solar setup to identify the right FoxESS battery capacity.",
    image: phase1Img,
    alt: "FoxESS battery specialist consulting with an Australian homeowner",
  },
  {
    title: "System Design",
    description:
      "Tailored FoxESS battery sizing, hybrid inverter compatibility and compliant installation planning for your home.",
    image: phase2Img,
    alt: "Engineer reviewing FoxESS battery and hybrid inverter system design",
  },
  {
    title: "FoxESS Installation",
    description:
      "Professional installation by licensed technicians focused on neat cabling, correct positioning and electrical safety.",
    image: phase3Img,
    alt: "Licensed electrician installing a FoxESS battery and inverter in an Australian garage",
  },
  {
    title: "Commissioning",
    description:
      "Complete system testing, safety checks and a clear handover walkthrough so you understand your FoxESS monitoring.",
    image: phase4Img,
    alt: "FoxESS specialist commissioning a newly installed battery system with a tablet",
  },
  {
    title: "Ongoing Support",
    description:
      "Dedicated Sydney & NSW support beyond installation whenever you have questions about your FoxESS system.",
    image: showcaseComplete,
    alt: "Completed FoxESS residential battery and hybrid inverter installation",
  },
];

export default function HomeMain() {
  return (
    <>
      <Helmet>
        <title>
          SolEarth Energy | Premium Solar Panel &amp; Hybrid Battery Systems
          Australia
        </title>
        <meta
          name="description"
          content="SolEarth Energy delivers CEC-approved premium solar panel installations, hybrid battery storage systems, and smart home energy solutions across Australia. Get your free solar quote today."
        />
        <link rel="canonical" href="https://solearthenergy.com.au/" />
        <meta
          property="og:title"
          content="SolEarth Energy | Premium Solar Panel &amp; Hybrid Battery Systems Australia"
        />
        <meta
          property="og:description"
          content="SolEarth Energy delivers CEC-approved premium solar panel installations, hybrid battery storage systems, and smart home energy solutions across Australia. Get your free solar quote today."
        />
        <meta property="og:url" content="https://solearthenergy.com.au/" />
      </Helmet>
      <HeroSection />
      <Suspense fallback={<div className="min-h-[320px]" />}>
        <WhyFoxessSection />
        <InstallationExperienceSection />
        <ExpertsBanner />
        <Products />
        <MarqueeBelt />
        {/* <ServicesSection /> */}
        <SolarCalculator />
        <PackagesSection />
        <InquirySection />
        <Process />
        <ScrollCarousel
          items={JOURNEY_CAROUSEL_ITEMS}
          label="FOXESS INSTALLATION JOURNEY"
          heading="Your FoxESS Journey, Step by Step."
        />
        <BatterySection />
        <WhyUsSection />
        <TestimonialsSection />
        <ConsultationSection />
        <BrandPartnersSection />
      </Suspense>
    </>
  );
}
