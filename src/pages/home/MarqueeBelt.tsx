import { Zap, Sun, BatteryCharging, MapPin, DollarSign, Leaf } from 'lucide-react'

const items = [
  { icon: BatteryCharging, text: '100% FoxESS Battery Installation Specialists', link: 'Our Focus', href: '#why-solearth' },
  { icon: Zap, text: 'FoxESS EQ4800, Mira HV26 & EP11 Systems Installed Daily', link: 'View Installs', href: '#foxess-installations' },
  { icon: Sun, text: 'FoxESS Hybrid Inverters & Modular Energy Storage', link: 'Explore Tech', href: '#battery-comparison' },
  { icon: MapPin, text: 'Dedicated FoxESS Installations Across Sydney & NSW', link: 'See Projects', href: '#foxess-installations' },
  { icon: DollarSign, text: 'Custom FoxESS Sizing & Existing Solar Integration', link: 'Our Process', href: '#process' },
  { icon: Leaf, text: 'Speak With a FoxESS Specialist — Support Beyond Installation', link: 'Get a Quote', href: '#contact' },
]

// Duplicate for seamless infinite loop
const marqueeItems = [...items, ...items]

export default function MarqueeBelt() {
  return (
    <div className="relative bg-linear-to-r from-[#0a1f44] via-[#1a3a6b] to-[#0a1f44] overflow-hidden py-3.5 border-y border-[#FCC200]/20">

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-[#0a1f44] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-[#0a1f44] to-transparent z-10 pointer-events-none" />

      {/* Scrolling track */}
      <div className="flex w-max animate-marquee gap-0">
        {marqueeItems.map((item, i) => {
          const Icon = item.icon
          return (
            <div
              key={i}
              className="flex items-center gap-2.5 px-6 whitespace-nowrap"
            >
              {/* Icon */}
              <Icon className="w-4 h-4 text-[#FCC200] shrink-0" />

              {/* Text */}
              <span className="text-white font-serif text-sm font-medium">{item.text}</span>

              {/* Link pill */}
              <a
                href={item.href}
                className="text-[10px] font-bold tracking-widest uppercase bg-[#FCC200] text-[#0a1f44] px-3 py-1 rounded-full hover:bg-[#e6af00] transition-colors duration-200 ml-1"
              >
                {item.link} →
              </a>

              {/* Divider dot */}
              <span className="w-1.5 h-1.5 rounded-full bg-[#FCC200]/40 ml-4 shrink-0" />
            </div>
          )
        })}
      </div>

      {/* Tailwind v4 keyframe injection */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
