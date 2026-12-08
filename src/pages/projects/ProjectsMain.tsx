import { Helmet } from 'react-helmet-async'
import ProjectsHero from './ProjectsHero'
import ProjectsStats from './ProjectsStats'
import ProjectsGrid from './ProjectsGrid'
import ProjectsProcess from './ProjectsProcess'


export default function ProjectsMain() {
  return (
    <>
      <Helmet>
        <title>FoxESS Projects | Battery &amp; Hybrid Installation Showcases | Solearth Energy</title>
        <meta name="description" content="Explore Solearth Energy's completed FoxESS battery and hybrid inverter installations across Sydney and New South Wales—built with hands-on experience and compliant workmanship." />
        <link rel="canonical" href="https://solearthenergy.com.au/projects" />
        <meta property="og:title" content="FoxESS Projects | Battery & Hybrid Installation Showcases | Solearth Energy" />
        <meta property="og:description" content="Explore Solearth Energy's completed FoxESS battery and hybrid inverter installations across Sydney and New South Wales—built with hands-on experience and compliant workmanship." />
        <meta property="og:url" content="https://solearthenergy.com.au/projects" />
      </Helmet>
      <ProjectsHero />
      <ProjectsStats />
      <ProjectsGrid />
      <ProjectsProcess />
    </>
  )
}
