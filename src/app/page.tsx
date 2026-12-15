import Hero from '@/components/Hero';
import About from '@/app/About/page';
import Projects from '@/app/Projects/page';
import Skills from '@/app/Skills/page';
import Contact from '@/app/Contact/page';
import HackathonVictories from '@/components/HackathonVictories';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import PortfolioAgent from '@/components/PortfolioAgent';
import Startups from '@/components/Startups';
import { PROFILE_IMAGE, SITE_URL } from '@/data/ai-profile';

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: 'Muhammad Sami | Forward Deployed Engineer & AI Agent Engineer',
  description:
    'Muhammad Sami builds serious AI systems, intelligent products, developer tools, automation workflows, and scalable full-stack platforms. Forward Deployed Engineer, AI Agent Engineer, Full-Stack Developer, and Founder.',
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#person` },
  mainEntity: { '@id': `${SITE_URL}/#person` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#profile-image`,
    url: PROFILE_IMAGE.url,
    contentUrl: PROFILE_IMAGE.url,
    width: PROFILE_IMAGE.width,
    height: PROFILE_IMAGE.height,
    caption: PROFILE_IMAGE.alt,
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <Hero />
      <About />
      <Services />
      <HackathonVictories />
      <Projects />
      <Skills />
      <Startups />
      <Testimonials />
      <FAQ />
      <Contact />
      <PortfolioAgent />
    </main>
  );
}