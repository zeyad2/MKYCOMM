import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function BlogsHeroSection() {
  return (
    <section className="relative bg-black">
      {/* Desktop - 1024px+ */}
      <div className="hidden lg:flex flex-col items-start px-[120px] pt-[180px] pb-[56px]">
        <RevealOnScroll animation="fade-up">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#FFE70B] shrink-0" />
              <h1 className="font-montserrat font-bold text-white text-[36px] leading-[105%]">
                Blogs
              </h1>
            </div>
            <p className="font-montserrat font-normal text-[#797979] text-[20px] leading-[150%] max-w-[504px]">
              Latest insights &amp; Innovations in Marketing Communication
            </p>
          </div>
        </RevealOnScroll>
      </div>

      {/* Mobile - below 1024px */}
      <div className="lg:hidden flex flex-col items-start px-6 pt-[126px] pb-8">
        <RevealOnScroll animation="fade-up">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full bg-[#FFE70B] shrink-0" />
              <h1 className="font-montserrat font-bold text-white text-[26px] leading-[105%]">
                Blogs
              </h1>
            </div>
            <p className="font-montserrat font-normal text-[#797979] text-[12px] leading-[150%]">
              Latest insights &amp; Innovations in Marketing Communication
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
