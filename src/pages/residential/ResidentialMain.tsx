import { useParams, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { RESIDENTIAL_PAGES_DATA } from '../../data/residentialData'
import ResidentialHero from './sections/ResidentialHero'
import ResidentialSpecs from './sections/ResidentialSpecs'
import ResidentialTimeline from './sections/ResidentialTimeline'
import ResidentialEducational from './sections/ResidentialEducational'
import BrandPartnersSection from '../home/BrandPartnersSection'

export default function ResidentialMain() {
  const { slug } = useParams<{ slug: string }>()

  const pageData = slug ? RESIDENTIAL_PAGES_DATA[slug] : null

  // Fallback to 6.6kW system if slug is invalid or not provided
  if (!pageData) {
    return <Navigate to="/residential/6-6kw" replace />
  }

  const formattedTitle = pageData.title.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  const seoTitle = `${formattedTitle} | SolEarth Energy`
  const seoDescription = pageData.tagline || `Learn more about SolEarth Energy's premium ${pageData.title} installation services, specifications, and savings in Australia.`

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={`https://solearthenergy.com.au/residential/${slug}`} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:url" content={`https://solearthenergy.com.au/residential/${slug}`} />
      </Helmet>
      <ResidentialHero
        title={pageData.title}
        tagline={pageData.tagline}
        heroBanner={pageData.heroBanner}
        heroBannerSub={pageData.heroBannerSub}
        savings={pageData.savings}
        backgroundImage={pageData.backgroundImage}
      />
      <ResidentialSpecs
        savings={pageData.savings}
        introTitle={pageData.introTitle}
        introDesc={pageData.introDesc}
        details={pageData.details}
      />
      <ResidentialTimeline timeline={pageData.timeline} header={pageData.timelineHeader} />

      {/* Educational Columns */}
      <ResidentialEducational educational={pageData.educational} />

      {/* Brand Partners */}

      <BrandPartnersSection />

    </div>
  )
}
