import { Helmet } from 'react-helmet-async'
import HeroSection from './HeroSection'
import MarqueeBelt from './MarqueeBelt'
import ExpertsBanner from './ExpertsBanner'
// import ServicesSection from './ServicesSection'
import SolarCalculator from './SolarCalculator'
import PackagesSection from './PackagesSection'
import InquirySection from './InquirySection'
import BatterySection from './BatterySection'
import WhyUsSection from './WhyUsSection'
import TestimonialsSection from './TestimonialsSection'
import ConsultationSection from './ConsultationSection'
import BrandPartnersSection from './BrandPartnersSection'
import Products from './Products'
import Process from './Process'

export default function HomeMain() {
  return (
    <>
      <Helmet>
        <title>SolEarth Energy | Premium Solar Panel &amp; Hybrid Battery Systems Australia</title>
        <meta name="description" content="SolEarth Energy delivers CEC-approved premium solar panel installations, hybrid battery storage systems, and smart home energy solutions across Australia. Get your free solar quote today." />
      </Helmet>
      <HeroSection />
      <ExpertsBanner />
      <Products />
      <MarqueeBelt />
      {/* <ServicesSection /> */}
      <SolarCalculator />
      <PackagesSection />
      <InquirySection />
      <Process />
      <BatterySection />
      <WhyUsSection />
      <TestimonialsSection />
      <ConsultationSection />
      <BrandPartnersSection />
    </>
  )
}
