import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  CheckCircle2,
  Phone,
  Sparkles,
  MapPin,
  Award,
  ChevronDown,
  ChevronUp,
  Zap,
  DollarSign,
  Shield,
} from "lucide-react";
import { SUBURBS_DATA } from "../../data/suburbsData";
import { useQuoteModal } from "../../components/QuoteModal";
import BrandPartnersSection from "../home/BrandPartnersSection";
import TestimonialsSection from "../home/TestimonialsSection";

export default function SuburbMain() {
  const { slug } = useParams<{ slug: string }>();
  const { openQuoteModal } = useQuoteModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const data = slug ? SUBURBS_DATA[slug] : null;

  if (!data) {
    return <Navigate to="/locations/hills-district" replace />;
  }

  const canonicalUrl = `https://solearthenergy.com.au/locations/${data.slug}`;

  const schemaOrg = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": [
          "SolarEnergyCompany",
          "HomeAndConstructionBusiness",
          "LocalBusiness",
        ],
        "@id": "https://solearthenergy.com.au/#organization",
        name: "SolEarth Energy",
        url: canonicalUrl,
        logo: "https://solearthenergy.com.au/logo.png",
        image: "https://solearthenergy.com.au/logo.png",
        telephone: "+61 435 359 431",
        email: "info@solearthenergy.com.au",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Suite 20, 1 Maitland Place",
          addressLocality: "Norwest",
          addressRegion: "NSW",
          postalCode: "2153",
          addressCountry: "AU",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -33.7314,
          longitude: 150.9632,
        },
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: data.name,
          },
          {
            "@type": "AdministrativeArea",
            name: "The Hills District",
          },
          {
            "@type": "AdministrativeArea",
            name: "Sydney NSW",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "35",
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Helmet>
        <title>{data.metaTitle}</title>
        <meta name="description" content={data.metaDescription} />
        <meta
          name="keywords"
          content={`${data.focusKeyword}, solar installer ${data.name}, solar panels ${data.name}, solar battery ${data.name}, best solar installer hills district`}
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={data.metaTitle} />
        <meta property="og:description" content={data.metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(schemaOrg)}</script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-[#020813] text-white pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden border-b border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 z-0" />
        <div className="absolute top-0 right-1/4 w-125 h-125 bg-[#1B74BB]/15 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-100 h-100 bg-[#FCC200]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FCC200]/15 border border-[#FCC200]/30 rounded-full text-[11px] font-black uppercase tracking-widest text-[#FCC200]">
              <Sparkles className="w-3.5 h-3.5" />
              {data.heroBadge}
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-tight text-white tracking-tight">
              {data.heroTitle}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium leading-relaxed">
              {data.heroSubtitle}
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm font-semibold text-slate-200 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Clean Energy Council Approved Solar Retailer</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>NSW Battery Rebate: Save up to $2,400</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>5.0 Star Google Rating (35+ Reviews)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Local Norwest Office Support (1 Maitland Pl)</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() =>
                  openQuoteModal(`Location: ${data.name} Solar & Battery Quote`)
                }
                className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FCC200] hover:bg-[#e08600] text-slate-950 font-black text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#FCC200]/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Request Free {data.name} Quote</span>
              </button>

              <a
                href="tel:0435359431"
                className="flex items-center justify-center gap-2.5 px-6 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm rounded-xl transition-all"
              >
                <Phone className="w-4 h-4 text-[#FCC200]" />
                <span>Call +61 435 359 431</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro & Local Relevance */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#1B74BB] rounded-full text-xs font-black tracking-wider uppercase">
                <MapPin className="w-3.5 h-3.5" />
                {data.region}
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
                {data.introTitle}
              </h2>
              <p className="text-slate-700 leading-relaxed font-normal text-sm sm:text-base">
                {data.introDesc}
              </p>
              <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-black uppercase text-slate-900 tracking-wider">
                    Physical Office Location
                  </p>
                  <p className="text-sm font-semibold text-slate-800">
                    {data.addressDetails}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {data.keyFeatures.map((f, i) => (
                <div
                  key={i}
                  className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-[#1B74BB]/40 transition-colors"
                >
                  <h3 className="font-serif font-bold text-slate-900 text-base mb-1.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FCC200]" />
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rebate Highlight Banner */}
      <section className="py-12 bg-linear-to-r from-[#1B74BB] to-[#125386] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-[#FCC200] uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                NSW Government Incentive
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold">
                {data.localRebateInfo.title}
              </h3>
              <p className="text-sm text-blue-50 leading-relaxed">
                {data.localRebateInfo.desc}
              </p>
            </div>
            <div className="shrink-0 text-center md:text-right">
              <div className="inline-block px-5 py-3 bg-white/10 border border-white/20 rounded-2xl backdrop-blur-xs mb-3">
                <p className="text-[11px] uppercase tracking-wider font-bold text-blue-100">
                  Eligible Incentive
                </p>
                <p className="text-2xl font-black text-[#FCC200]">
                  Up to $2,400 Off
                </p>
              </div>
              <div>
                <Link
                  to="/nsw-battery-rebate"
                  className="inline-block text-xs font-bold text-white hover:text-[#FCC200] underline underline-offset-4"
                >
                  Read full NSW Battery Rebate Guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Solar & Battery Packages */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">
              Recommended Packages
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-slate-900">
              Popular Solar & Battery Systems in {data.name}
            </h2>
            <p className="text-slate-600 text-sm">
              Engineered with Bloomberg Tier-1 N-Type panels and high-efficiency
              hybrid inverters for maximum rooftop return.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.popularPackages.map((pkg, i) => (
              <div
                key={i}
                className="rounded-3xl p-6 sm:p-8 border border-slate-200 bg-white shadow-lg shadow-slate-100 hover:shadow-xl hover:border-[#FCC200] transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-blue-50 text-[#1B74BB] rounded-full text-xs font-black uppercase">
                      Package 0{i + 1}
                    </span>
                    <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <Zap className="w-3.5 h-3.5 mr-1" /> Tier-1 Hardware
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-black text-slate-900">
                    {pkg.size}
                  </h3>
                  <p className="text-xs font-bold text-slate-500">
                    {pkg.panels}
                  </p>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-slate-400">
                      Best Suited For
                    </p>
                    <p className="text-xs font-semibold text-slate-700 leading-snug">
                      {pkg.bestFor}
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-2xl">
                    <p className="text-[10px] font-black uppercase text-emerald-700 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" /> Estimated Annual
                      Savings
                    </p>
                    <p className="text-lg font-black text-emerald-800">
                      {pkg.estSavings}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => openQuoteModal(`${data.name} - ${pkg.size}`)}
                  className="w-full mt-6 py-3.5 bg-slate-900 hover:bg-[#FCC200] hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center"
                >
                  Get Quote for This System
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/solar-system-costs"
              className="text-xs font-bold text-[#1B74BB] hover:underline"
            >
              Need detailed pricing and cost breakdown? Read our 2026 Solar
              System Cost Guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
              Frequently Asked Questions in {data.name}
            </h2>
            <p className="text-slate-600 text-sm">
              Answers about local grid approvals, battery incentives, and
              installation timelines.
            </p>
          </div>

          <div className="space-y-4">
            {data.faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-serif font-bold text-slate-900 hover:text-[#1B74BB] transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#FCC200] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal border-t border-slate-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands & Social Proof */}
      <BrandPartnersSection />
      <TestimonialsSection />

      {/* Final Local Contact CTA */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-[#FCC200] uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            Clean Energy Council Approved Solar Retailer
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold">
            Ready to Cut Your Electricity Bills in {data.name}?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Book a complimentary engineering site assessment with our Norwest
            team. We assess your roof, analyze your power bills, and calculate
            your exact return on investment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => openQuoteModal(`${data.name} Assessment`)}
              className="px-8 py-4 bg-[#FCC200] hover:bg-[#e08600] text-slate-950 font-black text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Get Free Assessment & Quote
            </button>
            <a
              href="tel:0435359431"
              className="px-6 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#FCC200]" />
              <span>0435 359 431</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
