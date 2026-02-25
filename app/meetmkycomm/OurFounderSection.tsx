import Image from 'next/image';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function OurFounderSection() {
  return (
    <section className="bg-[#0F0F0F]">

      {/* ── Desktop (lg+) ── */}
      <div className="hidden lg:block pt-[56px] pb-[56px]">
        <div className="mx-auto px-[40px] xl:px-[120px] max-w-[1440px]">

          {/* "Our Founder" — right-aligned, blue dot */}
          <RevealOnScroll animation="fade-up" className="flex justify-end mb-8">
            <div className="flex items-center gap-3">
              <span className="w-[33px] h-[32px] rounded-full bg-[#000FFF] flex-shrink-0" />
              <span className="font-montserrat font-bold text-[32px] leading-[1.19] text-white">
                Our Founder
              </span>
            </div>
          </RevealOnScroll>

          <div className="flex gap-8" style={{ height: 483 }}>

            {/* Col A – Name / Title */}
            <div className="w-[260px] xl:w-[368px] shrink-0">
              <RevealOnScroll animation="slide-right" delay={0}>
                <h3 className="font-montserrat font-bold text-[32px] leading-[1.19] text-white m-0">
                  Mahmoud Youssef
                </h3>
                <p className="font-montserrat font-normal text-[14px] leading-[2.14] text-[#A3A3A3] mt-1">
                  Managing Director
                </p>
              </RevealOnScroll>
            </div>

            {/* Col B – Photo */}
            <div
              className="rounded-xl overflow-hidden shrink-0 w-[260px] xl:w-[368px]"
              style={{ height: 483 }}
            >
              <RevealOnScroll animation="fade-in" delay={0.2} className="w-full h-full">
                <Image
                  src="/our-founder-img.png"
                  alt="Mahmoud Youssef – Managing Director, MKYCOMM"
                  width={368}
                  height={483}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </RevealOnScroll>
            </div>

            {/* Col C – Description */}
            <div className="flex-1 min-w-0" style={{ paddingTop: 213 }}>
              <RevealOnScroll animation="slide-left" delay={0.35}>
                <p className="font-montserrat font-normal text-[15px] leading-[1.8] text-[#A3A3A3]">
                  Under Mahmoud Youssef&apos;s leadership, MKYCOMM grew into a multi-national,
                  growth-focused agency known for cultural intelligence, clarity-driven design,
                  and strategic depth. What began as a personal vision has become a collective
                  discipline. A team dedicated to building brands with meaning, humility, and
                  long-term relevance.
                </p>
              </RevealOnScroll>
            </div>

          </div>
        </div>
      </div>

      {/* ── Mobile (< lg) ── */}
      <div className="lg:hidden px-6 pt-6 pb-6">

        {/* "Our Founder" — right-aligned, blue dot */}
        <RevealOnScroll animation="fade-up" className="flex justify-end mb-5">
          <div className="flex items-center gap-[6px]">
            <span className="w-[10px] h-[10px] rounded-full bg-[#000FFF] flex-shrink-0" />
            <span className="font-montserrat font-bold text-[18px] leading-[1.19] text-white">
              Our Founder
            </span>
          </div>
        </RevealOnScroll>

        {/* Photo */}
        <RevealOnScroll animation="fade-in" delay={0.1} className="w-full max-w-[500px] rounded-xl overflow-hidden" >
          <div style={{ aspectRatio: '342 / 202' }}>
            <Image
              src="/meetmkycomm/founder-mob.png"
              alt="Mahmoud Youssef – Managing Director, MKYCOMM"
              width={342}
              height={202}
              className="object-cover object-center w-full h-full"
              priority
            />
          </div>
        </RevealOnScroll>

        {/* Name + Title */}
        <RevealOnScroll animation="fade-up" delay={0.15} className="mt-4">
          <h3 className="font-montserrat font-bold text-[17px] leading-[1.19] text-white">
            Mahmoud Youssef
          </h3>
          <p className="font-montserrat font-normal text-[13px] leading-[1.5] text-[#A3A3A3] mt-[3px]">
            Managing Director
          </p>
        </RevealOnScroll>

        {/* Description */}
        <RevealOnScroll animation="fade-up" delay={0.25} className="mt-4">
          <p className="font-montserrat font-normal text-[12px] leading-[1.75] text-[#A3A3A3]">
            Under Mahmoud Youssef&apos;s leadership, MKYCOMM grew into a multi-national,
            growth-focused agency known for cultural intelligence, clarity-driven design,
            and strategic depth. What began as a personal vision has become a collective
            discipline. A team dedicated to building brands with meaning, humility, and
            long-term relevance.
          </p>
        </RevealOnScroll>

      </div>
    </section>
  );
}
