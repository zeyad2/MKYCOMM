import RevealOnScroll from '@/components/ui/RevealOnScroll';

const PLACEHOLDER_TAGS = ['Branding', 'Website', 'SEO'];

export default function WorkDetailHeroSection() {
  return (
    <section className="bg-black">
      {/* Desktop (lg+) */}
      <div className="hidden lg:block">
        <div className="mx-auto max-w-360 px-30 pt-14 pb-10">
          {/* Service Tags */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <div className="flex gap-6 items-center">
              {PLACEHOLDER_TAGS.map((tag) => (
                <div
                  key={tag}
                  className="bg-white/10 px-4 py-2.5 rounded-[28px] shrink-0"
                >
                  <p className="font-montserrat font-medium text-[16px] leading-[1.05] text-white m-0">
                    {tag}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Title Block */}
          <RevealOnScroll animation="fade-up" delay={0.1} duration={0.8}>
            <div className="mt-10 flex flex-col gap-1">
              <div className="flex gap-4 items-center">
                <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">
                  2024
                </p>
                <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
                <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">
                  India
                </p>
              </div>
              <p className="font-montserrat font-medium text-[36px] leading-[1.05] text-white m-0">
                Refreshing Gary Neville&apos;s digital presence
              </p>
            </div>
          </RevealOnScroll>

          {/* Hero Image Placeholder */}
          <RevealOnScroll animation="fade-up" delay={0.2} duration={1}>
            <div className="mt-10 w-full h-151 rounded-2xl bg-[#797979]" />
          </RevealOnScroll>
        </div>
      </div>

      {/* Mobile (< lg) */}
      <div className="lg:hidden">
        <div className="px-6 pt-10 pb-4">
          {/* Service Tags */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <div className="flex gap-2 items-center">
              {PLACEHOLDER_TAGS.map((tag) => (
                <div
                  key={tag}
                  className="bg-white/10 px-2 py-1 rounded-3xl shrink-0"
                >
                  <p className="font-montserrat font-medium text-[10px] leading-[1.05] text-white m-0">
                    {tag}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Title Block */}
          <RevealOnScroll animation="fade-up" delay={0.1} duration={0.8}>
            <div className="mt-4 flex flex-col gap-1">
              <div className="flex gap-1 items-center">
                <p className="font-montserrat font-normal text-[12px] leading-[1.05] text-[#797979] m-0">
                  2024
                </p>
                <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
                <p className="font-montserrat font-normal text-[12px] leading-[1.05] text-[#797979] m-0">
                  India
                </p>
              </div>
              <p className="font-montserrat font-medium text-[22px] leading-[1.05] text-white m-0">
                Refreshing Gary Neville&apos;s digital presence
              </p>
            </div>
          </RevealOnScroll>

          {/* Hero Image Placeholder */}
          <RevealOnScroll animation="fade-up" delay={0.2} duration={1}>
            <div className="mt-4 w-full h-42.75 rounded-sm bg-[#797979]" />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
