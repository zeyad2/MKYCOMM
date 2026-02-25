import Navbar from '@/components/navigation/Navbar';
import FooterSection from '@/components/sections/FooterSection';
import BlogsHeroSection from './BlogsHeroSection';
import BlogsLatestSection from './BlogsLatestSection';
import BlogsAllPostsSection from './BlogsAllPostsSection';

export const metadata = {
  title: 'Blogs - MKYCOMM',
  description:
    'Latest insights & Innovations in Marketing Communication from MKYCOMM.',
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <div className="relative overflow-x-hidden">
        <Navbar />
        <BlogsHeroSection />
      </div>
      <BlogsLatestSection />
      <BlogsAllPostsSection />
      <FooterSection />
    </main>
  );
}
