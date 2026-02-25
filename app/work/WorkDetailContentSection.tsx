import RevealOnScroll from '@/components/ui/RevealOnScroll';

const contentBlocks = [
  {
    label: 'Website',
    heading: 'Exclusive yet progressive',
    body: 'We created an exclusive yet progressive platform, evoking a sense of sophistication with storytelling at its core. Gary is a very busy man, with involvement in many areas - the new brand and website had to encompass everything Gary is and does.',
  },
  {
    label: 'Logo',
    heading: 'The heart of the brand',
    body: 'Centering the brand logo mark at the heart of the brand, the brand identity uses an unapologetically bold responsive logomark and typography to convey its messaging.',
  },
  {
    label: 'Process',
    heading: 'Carefully Curated Media',
    body: "With media being of utmost importance, we paired these snippets of Gary's life with a classic yet contemporary typeface that aims to add a level of sophistication to the brand.",
  },
];

function PlayButton({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-full bg-[#000FFF] ${className}`}>
      <svg viewBox="0 0 24 24" fill="white" className="w-1/2 h-1/2 ml-[6%]">
        <path d="M8 5v14l11-7z" />
        
      </svg>
    </div>
  );
}

function DesktopContentRow({
  label,
  heading,
  body,
}: {
  label: string;
  heading: string;
  body: string;
}) {
  return (
    <div className="flex gap-14 items-start">
      <RevealOnScroll animation="slide-right" duration={0.8} className="flex gap-1.5 items-center shrink-0">
        <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
        <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0">
          {label}
        </p>
      </RevealOnScroll>
      <RevealOnScroll animation="fade-up" delay={0.1} duration={0.8} className="shrink-0">
        <p className="font-montserrat font-medium text-[32px] leading-[1.05] text-white m-0">
          {heading}
        </p>
      </RevealOnScroll>
      <RevealOnScroll animation="slide-left" delay={0.2} duration={0.8} className="flex-1 min-w-0">
        <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0">
          {body}
        </p>
      </RevealOnScroll>
    </div>
  );
}

function MobileContentRow({
  label,
  heading,
  body,
}: {
  label: string;
  heading: string;
  body: string;
}) {
  return (
    <RevealOnScroll animation="fade-up" duration={0.8}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center" style={{ gap: '15px' }}>
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
            <p className="font-montserrat font-normal text-[10px] leading-[1.5] text-[#797979] m-0">
              {label}
            </p>
          </div>
          <p className="font-montserrat font-medium text-[12px] leading-[1.05] text-white m-0">
            {heading}
          </p>
        </div>
        <p className="font-montserrat font-normal text-[12px] leading-[1.5] text-[#797979] m-0">
          {body}
        </p>
      </div>
    </RevealOnScroll>
  );
}

export default function WorkDetailContentSection() {
  return (
    <section className="bg-black">
      {/* Desktop (lg+) */}
      <div className="hidden lg:block">
        <div className="mx-auto max-w-360 px-30 pt-10 pb-10">
          <div className="flex flex-col gap-10">
            {/* Image 1 — dark bg with play button */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="relative w-full h-151 rounded-2xl bg-[#181818] overflow-hidden">
                <PlayButton className="absolute left-8 bottom-8 w-12.5 h-[50px]" />
              </div>
            </RevealOnScroll>

            <DesktopContentRow {...contentBlocks[0]} />

            {/* Image 2 */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="w-full h-151 rounded-2xl bg-[#797979]" />
            </RevealOnScroll>

            <DesktopContentRow {...contentBlocks[1]} />

            {/* Image 3 */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="w-full h-151 rounded-2xl bg-[#797979]" />
            </RevealOnScroll>

            <DesktopContentRow {...contentBlocks[2]} />

            {/* Image 4 */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="w-full h-151 rounded-2xl bg-[#797979]" />
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Mobile (< lg) */}
      <div className="lg:hidden">
        <div className="px-6 pt-4 pb-4">
          <div className="flex flex-col gap-4">
            {/* Image 1 — dark bg with play button */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="relative w-full h-[171px] rounded-[4px] bg-[#181818] overflow-hidden">
                <PlayButton className="absolute left-2 bottom-2 w-[13.5px] h-[13.5px]" />
              </div>
            </RevealOnScroll>

            <MobileContentRow {...contentBlocks[0]} />

            {/* Image 2 */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="w-full h-[171px] rounded-[4px] bg-[#797979]" />
            </RevealOnScroll>

            <MobileContentRow {...contentBlocks[1]} />

            {/* Image 3 */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="w-full h-[171px] rounded-[4px] bg-[#797979]" />
            </RevealOnScroll>

            <MobileContentRow {...contentBlocks[2]} />

            {/* Image 4 */}
            <RevealOnScroll animation="fade-up" duration={1}>
              <div className="w-full h-[171px] rounded-[4px] bg-[#797979]" />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
