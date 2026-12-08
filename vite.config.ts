import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function preloadHeroPlugin(): Plugin {
  return {
    name: 'preload-hero-lcp',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      const assets = Object.keys(ctx.bundle)
      const desktopHero = assets.find((f) => /assets\/foxess-banner-1-[^/]+\.webp$/.test(f))
      const m640 = assets.find((f) => /assets\/foxess-banner-1-mobile-640-[^/]+\.webp$/.test(f))
      const m828 = assets.find((f) => /assets\/foxess-banner-1-mobile-828-[^/]+\.webp$/.test(f))
      const m1080 = assets.find((f) => /assets\/foxess-banner-1-mobile-1080-[^/]+\.webp$/.test(f))
      const t1024 = assets.find((f) => /assets\/foxess-banner-1-tablet-1024-[^/]+\.webp$/.test(f))
      const t1600 = assets.find((f) => /assets\/foxess-banner-1-tablet-1600-[^/]+\.webp$/.test(f))

      const tags: string[] = []
      if (m640 && m828 && m1080) {
        tags.push(`<link rel="preload" as="image" media="(max-width: 639px)" imagesrcset="/${m640} 640w, /${m828} 828w, /${m1080} 1080w" imagesizes="100vw" fetchpriority="high" />`)
      }
      if (t1024 && t1600) {
        tags.push(`<link rel="preload" as="image" media="(min-width: 640px) and (max-width: 1023px)" imagesrcset="/${t1024} 1024w, /${t1600} 1600w" imagesizes="100vw" fetchpriority="high" />`)
      }
      if (desktopHero) {
        tags.push(`<link rel="preload" as="image" media="(min-width: 1024px)" href="/${desktopHero}" fetchpriority="high" />`)
      }
      if (tags.length === 0) return html
      return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    preloadHeroPlugin(),
  ],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('scheduler')) {
              return 'react-core';
            }
            if (id.includes('gsap')) {
              return 'gsap';
            }
            if (id.includes('lucide-react')) {
              return 'lucide';
            }
            return 'vendor';
          }
        }
      }
    }
  }
})
