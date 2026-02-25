import RevealOnScroll from '@/components/ui/RevealOnScroll';

interface ContentBlock {
  heading: string;
  paragraphs: string[];
}

interface BlogPostContentSectionProps {
  intro: string;
  blocks: ContentBlock[];
}

export default function BlogPostContentSection({
  intro,
  blocks,
}: BlogPostContentSectionProps) {
  return (
    <section className="relative bg-black w-full">
      {/* ── Desktop (1024px+) ── */}
      <div className="hidden lg:flex flex-col gap-[16px] px-[120px] pb-[80px]">
        {/* Intro paragraph */}
        <RevealOnScroll animation="fade-up" delay={0.1}>
          <p className="font-montserrat font-normal text-[20px] leading-[1.5] text-[#797979] w-full">
            {intro}
          </p>
        </RevealOnScroll>

        {/* Content blocks */}
        {blocks.map((block, i) => (
          <RevealOnScroll key={i} animation="fade-up" delay={0.1 + i * 0.1}>
            <div className="flex flex-col gap-[12px] w-full">
              <h2 className="font-montserrat font-medium text-[24px] leading-[1.05] text-white m-0">
                {block.heading}
              </h2>
              <div className="flex flex-col gap-[8px]">
                {block.paragraphs.map((para, j) => (
                  <p
                    key={j}
                    className="font-montserrat font-normal text-[20px] leading-[1.5] text-[#797979] w-full"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      {/* ── Mobile (below 1024px) ── */}
      <div className="lg:hidden flex flex-col gap-[16px] px-[24px] pb-[64px]">
        {/* Intro paragraph */}
        <RevealOnScroll animation="fade-up" delay={0.1}>
          <p className="font-montserrat font-normal text-[12px] leading-[1.5] text-[#797979] w-full">
            {intro}
          </p>
        </RevealOnScroll>

        {/* Content blocks */}
        {blocks.map((block, i) => (
          <RevealOnScroll key={i} animation="fade-up" delay={0.1 + i * 0.1}>
            <div className="flex flex-col gap-[8px] w-full">
              <h2 className="font-montserrat font-medium text-[12px] leading-[1.05] text-white m-0">
                {block.heading}
              </h2>
              <div className="flex flex-col gap-[8px]">
                {block.paragraphs.map((para, j) => (
                  <p
                    key={j}
                    className="font-montserrat font-normal text-[12px] leading-[1.5] text-[#797979] w-full"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
