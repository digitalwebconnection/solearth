import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export interface ScrollCarouselItem {
  image: string
  title: string
  description: string
  alt?: string
}

interface ScrollCarouselProps {
  items: ScrollCarouselItem[]
  label?: string
  heading?: string
  id?: string
}

export default function ScrollCarousel({
  items,
  label = 'FOXESS INSTALLATION JOURNEY',
  heading = 'From First Consultation to Lasting Support.',
  id = 'foxess-journey-carousel',
}: ScrollCarouselProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [progress, setProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const loadedCountRef = useRef(0)

  const handleImageLoad = () => {
    loadedCountRef.current += 1
    if (loadedCountRef.current >= items.length) {
      ScrollTrigger.refresh()
    }
  }

  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      if (!section || !track || items.length === 0) return

      const mm = gsap.matchMedia()

      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth)

          const updateCardEmphasis = () => {
            const viewportCenter = window.innerWidth / 2
            cardRefs.current.forEach((card) => {
              if (!card) return
              const rect = card.getBoundingClientRect()
              const cardCenter = rect.left + rect.width / 2
              const dist = Math.abs(viewportCenter - cardCenter)
              const norm = Math.min(1, dist / (window.innerWidth * 0.55))
              const scale = 1 - norm * 0.04
              const opacity = 1 - norm * 0.18
              gsap.set(card, { scale, opacity })
            })
          }

          updateCardEmphasis()

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              end: () => `+=${Math.max(getDistance(), 1)}`,
              snap: items.length > 1 ? 1 / (items.length - 1) : undefined,
              onUpdate: (self) => {
                setProgress(self.progress)
                const idx = Math.min(
                  items.length - 1,
                  Math.max(0, Math.round(self.progress * (items.length - 1)))
                )
                setActiveIndex(idx)
                updateCardEmphasis()
              },
              onRefresh: () => {
                updateCardEmphasis()
              },
            },
          })

          return () => {
            tween.scrollTrigger?.kill()
            tween.kill()
            cardRefs.current.forEach((card) => {
              if (card) gsap.set(card, { clearProps: 'transform,opacity' })
            })
          }
        }
      )

      return () => {
        mm.revert()
      }
    },
    { scope: sectionRef, dependencies: [items.length] }
  )

  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 0) return
    const p = Math.min(1, Math.max(0, el.scrollLeft / maxScroll))
    setProgress(p)
    const idx = Math.min(
      items.length - 1,
      Math.max(0, Math.round(p * (items.length - 1)))
    )
    setActiveIndex(idx)
  }

  const formatNum = (n: number) => String(n).padStart(2, '0')

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={heading}
      className="relative bg-white text-[#0a1f44] md:h-screen flex flex-col justify-between py-12 md:py-10 overflow-x-hidden"
    >
      {/* Top Pinned Header */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 shrink-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
              <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">
                {label}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#0a1f44] leading-tight tracking-tight">
              {heading}
            </h2>
          </div>

          <div className="text-sm font-extrabold tracking-widest text-[#0a1f44] tabular-nums">
            <span className="text-[#1B74BB]">{formatNum(activeIndex + 1)}</span>
            <span className="text-slate-300 mx-1.5">/</span>
            <span className="text-slate-500">{formatNum(items.length)}</span>
          </div>
        </div>
      </div>

      {/* Horizontal Card Track (Desktop GSAP pinned / Mobile native swipe) */}
      <div className="my-auto w-full py-6 md:py-4">
        <div
          ref={trackRef}
          onScroll={handleMobileScroll}
          className="flex items-stretch gap-5 md:gap-8 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-6 md:pr-24 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none will-change-transform [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <article
              key={item.title}
              ref={(el) => {
                cardRefs.current[idx] = el as HTMLDivElement | null
              }}
              className="w-[70vw] sm:w-[360px] md:w-[420px] shrink-0 snap-center bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/70 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  loading="lazy"
                  decoding="async"
                  width={840}
                  height={630}
                  onLoad={handleImageLoad}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0a1f44]/90 text-[#FCC200] text-xs font-extrabold tracking-wider">
                  {formatNum(idx + 1)}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-2">
                <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0a1f44] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Yellow Progress Bar & Counter */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FCC200] rounded-full transition-[width] duration-150 ease-out"
              style={{ width: `${Math.max(8, Math.round(progress * 100))}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-600 tabular-nums shrink-0">
            {formatNum(activeIndex + 1)} / {formatNum(items.length)}
          </span>
        </div>
      </div>
    </section>
  )
}
