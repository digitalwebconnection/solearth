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
        <title>About Us | Solearth Energy — Sydney&apos;s FoxESS Battery Specialists</title>
        <meta name="description" content="Discover Solearth Energy's exclusive focus on FoxESS battery and hybrid inverter installations across Sydney and New South Wales — built on hands-on experience, quality workmanship, and ongoing support." />
        <link rel="canonical" href="https://solearthenergy.com.au/about" />
        <meta property="og:title" content="About Us | Solearth Energy — Sydney's FoxESS Battery Specialists" />
        <meta property="og:description" content="Discover Solearth Energy's exclusive focus on FoxESS battery and hybrid inverter installations across Sydney and New South Wales — built on hands-on experience, quality workmanship, and ongoing support." />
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
