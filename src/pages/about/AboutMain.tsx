import { Helmet } from 'react-helmet-async'
import AboutHero from './AboutHero'
import AboutStory from './AboutStory'
import AboutStats from './AboutStats'
import AboutPillars from './AboutPillars'
import AboutValues from './AboutValues'
import AboutExpertise from './AboutExpertise'
import AboutTimeline from './AboutTimeline'


export default function AboutMain() {
  return (
    <>
      <Helmet>
        <title>About Us | SolEarth Energy Australia</title>
        <meta name="description" content="Discover SolEarth Energy's mission, values, and our commitment to bringing clean, reliable, and sustainable solar energy solutions to homes and businesses across Australia." />
        <link rel="canonical" href="https://solearthenergy.com.au/about" />
        <meta property="og:title" content="About Us | SolEarth Energy Australia" />
        <meta property="og:description" content="Discover SolEarth Energy's mission, values, and our commitment to bringing clean, reliable, and sustainable solar energy solutions to homes and businesses across Australia." />
        <meta property="og:url" content="https://solearthenergy.com.au/about" />
      </Helmet>
      <AboutHero />
      <AboutStory />
      <AboutStats />
      <AboutPillars />
      <AboutValues />
      <AboutTimeline />
      <AboutExpertise />
    </>
  )
}
