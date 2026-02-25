import Navbar from '@/components/navigation/Navbar';
import FooterSection from '@/components/sections/FooterSection';
import CTASection from '@/app/our-work/CTASection';
import WorkDetailHeroSection from './WorkDetailHeroSection';
import WorkDetailInfoSection from './WorkDetailInfoSection';
import WorkDetailContentSection from './WorkDetailContentSection';
import WorkSliderSection from './WorkSliderSection';

export const metadata = {
  title: 'Work - MKYCOMM',
  description: 'Case study showcasing our work and creative process.',
};

export default function WorkPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black">
      <Navbar />
      <div className="pt-24 lg:pt-30">
        <WorkDetailHeroSection />
        <WorkDetailInfoSection />
        <WorkDetailContentSection />
        <WorkSliderSection />
        <CTASection />
      </div>
      <FooterSection />
    </main>
  );
}
