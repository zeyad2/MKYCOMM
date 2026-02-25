import Navbar from '@/components/navigation/Navbar';
import FooterSection from '@/components/sections/FooterSection';
import BlogsSliderSection from '@/app/(home)/_components/BlogsSliderSection';
import BlogPostHeroSection from './BlogPostHeroSection';
import BlogPostContentSection from './BlogPostContentSection';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const LOREM =
  '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."';

// Placeholder blog post data — replace with CMS/API fetch when ready
const placeholderPost = {
  year: '2024',
  location: 'India',
  title: "Refreshing Gary Neville's digital presence",
  intro: LOREM,
  blocks: [
    {
      heading: 'Lorem ipsum',
      paragraphs: [LOREM, LOREM],
    },
    {
      heading: 'Lorem ipsum',
      paragraphs: [LOREM, LOREM],
    },
  ],
};

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;

  const fallbackTitle = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return {
    title: `${fallbackTitle} - MKYCOMM Blogs`,
    description:
      'Read the latest insights and innovations in marketing communication from MKYCOMM.',
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  await params;

  return (
    <main className="min-h-screen overflow-x-hidden bg-black">
      <div className="relative overflow-x-hidden">
        <Navbar />
        <BlogPostHeroSection
          year={placeholderPost.year}
          location={placeholderPost.location}
          title={placeholderPost.title}
        />
        <BlogPostContentSection
          intro={placeholderPost.intro}
          blocks={placeholderPost.blocks}
        />
        <BlogsSliderSection />
      </div>
      <FooterSection />
    </main>
  );
}
