import Navbar from '@/components/navigation/Navbar';
import FooterSection from '@/components/sections/FooterSection';
import OurWorkSection from './OurWorkSection';
import CTASection from './CTASection';

export const metadata = {
  title: 'Our Work - MKYCOMM',
  description: 'Explore the diverse range of projects that demonstrate our creativity and expertise',
};

export default function OurWork() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black">
      <Navbar />
      <div className="pt-[96px] lg:pt-[120px]">
        <OurWorkSection />
        <CTASection />
      </div>
      <FooterSection />
    </main>
  );
}
