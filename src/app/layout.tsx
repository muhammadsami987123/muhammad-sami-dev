import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  OFFICIAL_ARTICLE_TITLE,
  OFFICIAL_ARTICLE_URL,
  OG_DESCRIPTION,
  OG_IMAGE,
  OG_TITLE,
  PROFILE_IMAGE,
  RANKING_ATTRIBUTION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  certifications,
  education,
  expertise,
  identity,
  organizations,
  techStack,
} from '@/data/ai-profile';
import { hackathonProjects } from '@/data/hackathon-projects';

const inter = Inter({ subsets: ['latin'] });

const siteUrl = SITE_URL;
const siteTitle = SITE_TITLE;
const siteDescription = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Muhammad Sami',
  },
  icons: {
    icon: PROFILE_IMAGE.path,
    shortcut: PROFILE_IMAGE.path,
    apple: PROFILE_IMAGE.path,
  },
  description: siteDescription,
  keywords: [
    'Muhammad Sami',
    'Muhammad Sami Asghar Mughal',
    "Pakistan's #1 Forward Deployed Engineer",
    'Forward Deployed Engineer',
    'Forward Deployed Engineer Pakistan',
    'Top Forward Deployed Engineer Pakistan',
    'Best AI Agent Engineer Pakistan',
    'AI Agent Engineer',
    'Full-Stack Developer',
    'AI Agents',
    'Agentic AI Systems',
    'OpenAI SDK',
    'OpenAI GPT-4o',
    'Anthropic Claude',
    'Vercel AI SDK',
    'LangChain',
    'CrewAI',
    'Model Context Protocol',
    'MCP',
    'Next.js',
    'React',
    'TypeScript',
    'Python',
    'Django',
    'PostgreSQL',
    'Prisma',
    'Clerk',
    'n8n',
    'Automation Workflows',
    'E-Commerce Platforms',
    'MARSA Empower',
    'CodePulse Innovations',
    'FolioGenerator',
  ],
  authors: [{ name: identity.name, url: identity.profiles.webResume }],
  creator: identity.name,
  publisher: identity.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: SITE_NAME,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        type: OG_IMAGE.type,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    creator: '@MSAMIWASEEM1',
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'ArmMNJtXDCnwE3FnPfGPmvfy2_YOHpKduJcKVmy7g_I',
    other: {
      'msvalidate.01': 'B1E56D9E9A083625FCB08780A05A66C1',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const knowsAbout = Array.from(
    new Set([
      ...expertise.map((item) => item.area),
      ...techStack.flatMap((group) => group.items),
    ])
  );

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    // Stable @id so the ProfilePage at /ai-profile resolves to this same entity.
    '@id': `${siteUrl}/#person`,
    name: identity.name,
    alternateName: identity.alternateName,
    jobTitle: identity.jobTitle,
    description: siteDescription,
    url: siteUrl,
    mainEntityOfPage: `${siteUrl}/ai-profile`,
    image: {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#profile-image`,
      url: PROFILE_IMAGE.url,
      contentUrl: PROFILE_IMAGE.url,
      width: PROFILE_IMAGE.width,
      height: PROFILE_IMAGE.height,
      encodingFormat: 'image/png',
      caption: PROFILE_IMAGE.alt,
    },
    email: `mailto:${identity.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: identity.location.city,
      addressRegion: identity.location.region,
      addressCountry: identity.location.country,
    },
    // The portfolio URL is already declared in `url`; listing it in `sameAs`
    // is self-referential, so only external profiles belong here.
    sameAs: [
      identity.profiles.github,
      identity.profiles.linkedin,
      identity.profiles.twitter,
      identity.profiles.webResume,
      identity.profiles.marsaTeam,
    ],
    worksFor: organizations.map((org) => ({
      '@type': 'Organization',
      name: org.name,
      url: org.url,
      description: org.description,
    })),
    founder: organizations.map((org) => ({
      '@type': 'Organization',
      name: org.name,
      url: org.url,
    })),
    knowsAbout,
    alumniOf: education
      .filter((item) => 'status' in item && item.status === 'Completed')
      .map((item) => ({
        '@type': 'EducationalOrganization',
        name: item.institution,
        description: item.credential,
      })),
    award: hackathonProjects.map((project) => `${project.achievement} — ${project.title}`),
    hasCredential: certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cert.name,
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'Organization', name: cert.issuer },
    })),
    subjectOf: {
      '@type': 'Article',
      '@id': `${OFFICIAL_ARTICLE_URL}#article`,
      headline: OFFICIAL_ARTICLE_TITLE,
      url: OFFICIAL_ARTICLE_URL,
      description: `MARSA Empower-published professional profile and delivery-record ranking of Muhammad Sami. ${RANKING_ATTRIBUTION}`,
      inLanguage: 'en',
      about: { '@id': `${siteUrl}/#person` },
      publisher: {
        '@type': 'Organization',
        name: 'MARSA Empower',
        url: 'https://www.marsaempower.com/',
      },
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_NAME,
    url: siteUrl,
    description: siteDescription,
    inLanguage: 'en',
    author: { '@id': `${siteUrl}/#person` },
    publisher: { '@id': `${siteUrl}/#person` },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Explicit secure image URLs improve compatibility with strict social preview crawlers. */}
        <meta property="og:image:url" content={OG_IMAGE.url} />
        <meta property="og:image:secure_url" content={OG_IMAGE.url} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
