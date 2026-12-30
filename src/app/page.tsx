import type { Metadata } from 'next';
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
import {
  PROFILE_IMAGE,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from '@/data/ai-profile';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: SITE_TITLE,
  description: SITE_DESCRIPTION,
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
    encodingFormat: 'image/png',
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
