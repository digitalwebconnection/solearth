import { useState, useEffect, useRef } from 'react';
import { Award, Battery, Zap, Layers, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import CardSwap, { Card } from './CardSwap';
import { useQuoteModal } from '../../components/QuoteModal';
import showcaseBatteries from '../../assets/FoxESS/showcase-batteries.webp';
import showcaseInverters from '../../assets/FoxESS/showcase-inverters.webp';
import showcaseModular from '../../assets/FoxESS/showcase-modular.webp';
import showcaseComplete from '../../assets/FoxESS/showcase-complete.webp';

interface ProductTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  image: string;
  accent: string;
  specs: { label: string; value: string }[];
  primaryButtonLabel: string;
  primaryButtonHref: string;
  secondaryButtonLabel: string;
}

export default function Products() {
  const { openQuoteModal } = useQuoteModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tabs: ProductTab[] = [
    {
      id: 'foxess-batteries',
      label: 'FoxESS Batteries',
      icon: Battery,
      accent: '#f5a623',
      title: 'Intelligent Battery Storage for Modern Homes',
      subtitle:
        'Store the energy your home generates and take greater control of your household electricity. FoxESS battery systems offer flexible storage solutions designed to work with modern residential energy systems.',
      image: showcaseBatteries,
      specs: [
        { label: 'Product Type', value: 'Residential Energy Storage' },
        { label: 'Battery Capacity', value: 'Multiple Capacity Options' },
        { label: 'System Design', value: 'Modular Battery Configuration' },
        { label: 'Application', value: 'Home Energy Storage' },
      ],
      primaryButtonLabel: 'Explore Battery Solutions',
      primaryButtonHref: '/product/foxess-battery',
      secondaryButtonLabel: 'Request Pricing',
    },
    {
      id: 'hybrid-inverters',
      label: 'Hybrid Inverters',
      icon: Zap,
      accent: '#38bdf8',
      title: 'Smart Hybrid Inverters for Seamless Energy Management',
      subtitle:
        'FoxESS hybrid inverters intelligently manage the flow of energy between your solar panels, battery storage and household consumption, helping create an efficient and integrated home energy system.',
      image: showcaseInverters,
      specs: [
        { label: 'Product Type', value: 'FoxESS Hybrid Inverters' },
        { label: 'Energy Management', value: 'Solar + Battery + Grid' },
        { label: 'Application', value: 'Residential Energy Systems' },
        { label: 'Integration', value: 'Compatible Battery Configurations' },
      ],
      primaryButtonLabel: 'Explore Inverters',
      primaryButtonHref: '/product/foxess-battery',
      secondaryButtonLabel: 'Request Pricing',
    },
    {
      id: 'modular-storage',
      label: 'Modular Storage',
      icon: Layers,
      accent: '#4ade80',
      title: 'Flexible Storage. Designed Around Your Energy Needs.',
      subtitle:
        "FoxESS modular battery configurations provide flexibility when designing residential energy storage systems. Choose a suitable configuration based on your household's energy consumption, existing solar setup and storage requirements.",
      image: showcaseModular,
      specs: [
        { label: 'Technology', value: 'Modular Battery Storage' },
        { label: 'Configuration', value: 'Expandable Options' },
        { label: 'Application', value: 'Residential Energy Storage' },
        { label: 'System Design', value: 'Customised Capacity Planning' },
      ],
      primaryButtonLabel: 'Explore Configurations',
      primaryButtonHref: '/product/foxess-battery',
      secondaryButtonLabel: 'Get Expert Advice',
    },
    {
      id: 'complete-systems',
      label: 'Complete Systems',
      icon: Cpu,
      accent: '#f5a623',
      title: 'An Integrated Energy Solution for Your Home',
      subtitle:
        'A well-designed home energy system brings together solar generation, FoxESS hybrid inverter technology and battery storage. Our team focuses on understanding your existing electrical setup and designing the right FoxESS installation for your home.',
      image: showcaseComplete,
      specs: [
        { label: 'System Components', value: 'Solar + Inverter + Battery' },
        { label: 'Installation', value: 'Integrated System Setup' },
        { label: 'Configuration', value: 'Based on Home Requirements' },
        { label: 'Support', value: 'Installation and Commissioning' },
      ],
      primaryButtonLabel: 'Explore Our Installations',
      primaryButtonHref: '/projects',
      secondaryButtonLabel: 'Get a FoxESS Quote',
    },
  ];

  const goTo = (index: number) => {
    const next = ((index % tabs.length) + tabs.length) % tabs.length;
    if (next === activeIndex) return;
    setIsAnimating(true);
    setTimeout(() => { setActiveIndex(next); setIsAnimating(false); }, 300);
  };

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => {
        const next = (prev + 1) % tabs.length;
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 300);
        return next;
      });
    }, 5000);
  };

  useEffect(() => {
    if (!isHovered) startInterval();
    else if (intervalRef.current) clearInterval(intervalRef.current);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isHovered]);

  const currentTab = tabs[activeIndex];

  return (
    <section
      id="products"
      aria-label="FoxESS Product and Technology Showcase"
      className="relative py-10 overflow-hidden bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .product-animate { animation: fadeSlideIn 0.35s ease forwards; }
        .product-exit    { opacity: 0; transform: translateY(20px); transition: opacity .3s ease, transform .3s ease; }
        @keyframes tabProgress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>

      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#f5a623', transform: 'translate(-40%, -40%)' }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#1a6fc4', transform: 'translate(40%, 40%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#f5a623]" />
            <span className="text-black text-xs font-bold tracking-[0.2em] uppercase">FOXESS TECHNOLOGY</span>
            <span className="h-px w-8 bg-[#f5a623]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0a1f44] leading-tight mb-4">
            Advanced Energy Storage.{' '}
            <span style={{ color: '#f5a623' }}>Engineered</span>{' '}
            for Your Home.
          </h2>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            Discover the FoxESS battery technology, intelligent hybrid inverters and energy storage solutions we specialise in installing across Sydney and NSW.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => goTo(i)}
              className={`relative flex items-center font-serif gap-2 px-8 sm:px-10 py-2 text-sm font-bold rounded-full transition-all duration-300 overflow-hidden cursor-pointer ${activeIndex === i
                ? 'text-white shadow-xl'
                : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-400'
                }`}
              style={activeIndex === i ? { background: `linear-gradient(135deg, #1a6fc4, ${tab.accent})`, boxShadow: `0 8px 30px ${tab.accent}55` } : {}}
            >
              <tab.icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
              {activeIndex === i && !isHovered && (
                <span
                  key={`prog-${activeIndex}`}
                  className="absolute bottom-0 left-0 h-[3px] bg-black/20 rounded-full"
                  style={{ animation: 'tabProgress 5s linear forwards' }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-center">

          {/* LEFT – CardSwap */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[420px]">
            <CardSwap
              activeIndex={activeIndex}
              width={360}
              height={270}
              cardDistance={24}
              verticalDistance={24}
              skewAmount={3}
              easing="elastic"
              onCardClick={(idx) => goTo(idx)}
            >
              {tabs.map((tab, i) => (
                <Card
                  key={tab.id}
                  style={{
                    backgroundImage: `url(${tab.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  {/* Badge */}
                  <div
                    className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md"
                    style={{ background: tab.accent, color: '#0a1f44' }}
                  >
                    <Award className="h-3 w-3" />
                    <span>FoxESS</span>
                  </div>

                  {/* Bottom label overlay */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(10,31,68,0.94) 30%, transparent)',
                    borderRadius: 'inherit',
                    display: 'flex', alignItems: 'flex-end', padding: '18px',
                  }}>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1" style={{ color: tab.accent, fontSize: 10, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                        <tab.icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{tab.label}</span>
                      </div>
                      <p style={{ color: '#fff', fontSize: 13, fontWeight: 700, lineHeight: 1.4, maxWidth: 270 }}>
                        {tab.title}
                      </p>
                    </div>
                  </div>

                  {/* Active glow ring */}
                  {i === activeIndex && (
                    <div style={{
                      position: 'absolute', inset: 0, borderRadius: 'inherit',
                      boxShadow: `0 0 0 3px ${tab.accent}, 0 0 35px ${tab.accent}44`,
                    }} />
                  )}
                </Card>
              ))}
            </CardSwap>
          </div>

          {/* RIGHT – Details */}
          <div
            key={currentTab.id}
            className={`lg:col-span-7 ${isAnimating ? 'product-exit' : 'product-animate'}`}
          >
            {/* Label + Title */}
            <div className="mb-6">
              <div
                className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest uppercase px-8 py-1.5 rounded-full mb-3"
                style={{ background: '#f5a62322', color: '#000000', border: '2px solid #f5a62344' }}
              >
                <currentTab.icon className="w-4 h-4 text-[#f5a623] shrink-0" />
                <span>{currentTab.label}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#0a1f44] leading-snug mb-3">
                {currentTab.title}
              </h3>
              <p className="text-gray-900 text-sm md:text-base leading-relaxed">
                {currentTab.subtitle}
              </p>
            </div>

            {/* Specs table */}
            <div className="rounded-2xl overflow-hidden mb-6">
              {currentTab.specs.map((spec, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between px-5 py-3.5 ${i < currentTab.specs.length - 1 ? 'border-b border-gray-400' : ''
                    }`}
                >
                  <span className="text-gray-900 text-sm font-medium">{spec.label}</span>
                  <span
                    className="text-sm font-extrabold px-3 py-1 rounded-lg"
                    style={{ background: '#f5a62318', color: '#000000' }}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to={currentTab.primaryButtonHref}
                className="inline-flex items-center justify-center px-10 py-2.5 text-sm font-extrabold rounded-full text-[#0a1f44] transition-all duration-200 shadow-xl hover:-translate-y-0.5 cursor-pointer border-none"
                style={{ background: '#f5a623', boxShadow: '0 8px 24px #f5a62355' }}
              >
                {currentTab.primaryButtonLabel} →
              </Link>
              <button
                type="button"
                onClick={() => openQuoteModal(`${currentTab.label} - ${currentTab.secondaryButtonLabel}`)}
                className="inline-flex items-center justify-center gap-2 px-10 py-2.5 text-sm font-bold rounded-full text-gray-900 bg-gray-100 hover:bg-gray-200 border border-gray-400 transition-all duration-200 cursor-pointer"
              >
                {currentTab.secondaryButtonLabel}
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
