import RevealOnScroll from '@/components/ui/RevealOnScroll';

interface BlogPostHeroSectionProps {
  year: string;
  location: string;
  title: string;
}

export default function BlogPostHeroSection({
  year,
  location,
  title,
}: BlogPostHeroSectionProps) {
  return (
    <section className="relative bg-black w-full">
      {/* ── Desktop (1024px+) ── */}
      <div className="hidden lg:flex flex-col gap-[40px] items-start px-[120px] pt-[160px] pb-[56px]">
        {/* Meta + Title */}
        <RevealOnScroll animation="fade-up" delay={0.1}>
          <div className="flex flex-col gap-[4px] w-full">
            {/* Meta row: year • location */}
            <div className="flex gap-[16px] items-center">
              <span className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979]">
                {year}
              </span>
              {/* Bullet dot */}
              <span
                className="shrink-0 rounded-full bg-[#797979]"
                style={{ width: 6, height: 6 }}
                aria-hidden="true"
              />
              <span className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979]">
                {location}
              </span>
            </div>

            {/* Post title */}
            <h1 className="font-montserrat font-medium text-white text-[36px] leading-[1.05] m-0 mt-1 w-full">
              {title}
            </h1>
          </div>
        </RevealOnScroll>

        {/* Hero image placeholder */}
        <RevealOnScroll animation="fade-up" delay={0.25} className="w-full">
          <div
            className="w-full rounded-[16px] bg-[#797979] overflow-hidden"
            style={{ height: 600 }}
            role="img"
            aria-label={`Cover image for: ${title}`}
          />
        </RevealOnScroll>
      </div>

      {/* ── Mobile (below 1024px) ── */}
      <div className="lg:hidden flex flex-col gap-[16px] items-start p-[24px] pt-[120px]">
        {/* Meta + Title */}
        <RevealOnScroll animation="fade-up" delay={0.1}>
          <div className="flex flex-col gap-[4px] w-full">
            {/* Meta row: year • location */}
            <div className="flex gap-[4px] items-center">
              <span className="font-montserrat font-normal text-[12px] leading-[1.05] text-[#797979]">
                {year}
              </span>
              {/* Bullet dot */}
              <span
                className="shrink-0 rounded-full bg-[#797979] mx-[0.333px]"
                style={{ width: 4, height: 4 }}
                aria-hidden="true"
              />
              <span className="font-montserrat font-normal text-[12px] leading-[1.05] text-[#797979]">
                {location}
              </span>
            </div>

            {/* Post title */}
            <h1 className="font-montserrat font-medium text-white text-[22px] leading-[1.05] m-0 mt-1 w-full">
              {title}
            </h1>
          </div>
        </RevealOnScroll>

        {/* Hero image placeholder */}
        <RevealOnScroll animation="fade-up" delay={0.2} className="w-full">
          <div
            className="w-full rounded-[4px] bg-[#797979] overflow-hidden"
            style={{ aspectRatio: '325 / 162.5' }}
            role="img"
            aria-label={`Cover image for: ${title}`}
          />
        </RevealOnScroll>
      </div>
    </section>
  );
}
