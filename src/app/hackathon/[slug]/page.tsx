import { hackathonProjects } from '@/data/hackathon-projects';
import HackathonProjectDetailClient from '@/components/HackathonProjectDetailClient';
import { SITE_NAME, SITE_URL } from '@/data/ai-profile';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params
  const project = hackathonProjects.find((p) => p.slug === slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  const title = `${project.title} | Muhammad Sami`
  const url = `${SITE_URL}/hackathon/${project.slug}`
  const image = project.imageUrl.startsWith('http') ? project.imageUrl : `${SITE_URL}${project.imageUrl}`
  const imageAlt = `${project.title} project visual`

  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE_NAME,
      title,
      description: project.description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.description,
      images: [{ url: image, alt: imageAlt }],
    },
  }
}

export async function generateStaticParams() {
    return hackathonProjects.map((project) => ({
        slug: project.slug,
    }));
}

export default function Page() {
    return <HackathonProjectDetailClient />;
}
