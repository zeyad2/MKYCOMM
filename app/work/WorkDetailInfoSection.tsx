import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function WorkDetailInfoSection() {
  return (
    <section className="bg-black">
      {/* Desktop (lg+) */}
      <div className="hidden lg:block">
        <div className="mx-auto max-w-360 px-30 pt-9 pb-10">
          {/* Row 1: Title + Metadata */}
          <div className="flex gap-26 items-start">
            <RevealOnScroll animation="slide-right" duration={0.8}>
              <p className="font-montserrat font-medium text-[36px] leading-[1.05] text-white m-0 w-114 shrink-0">
                Refreshing Gary Neville&apos;s digital presence
              </p>
            </RevealOnScroll>

            {/* Metadata: Client / Industry / Duration */}
            <RevealOnScroll animation="slide-left" delay={0.15} duration={0.8} className="flex flex-1 items-start">
              <div className="flex flex-1 flex-col gap-1 items-start">
                <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">
                  Client
                </p>
                <p className="font-montserrat font-medium text-[20px] leading-[1.05] text-white m-0">
                  Gary Neville
                </p>
              </div>
              <div className="flex flex-1 flex-col gap-1 items-start">
                <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">
                  Industry
                </p>
                <p className="font-montserrat font-medium text-[20px] leading-[1.05] text-white m-0">
                  Personal Branding
                </p>
              </div>
              <div className="flex flex-col gap-1 items-end shrink-0">
                <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">
                  Duration
                </p>
                <p className="font-montserrat font-medium text-[20px] leading-[1.05] text-white m-0">
                  12 Weeks
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* Row 2: Description */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0 mt-14 w-full">
              We were tasked to reimagine all aspects of the Gary Neville brand, from his personal brand identity through to carefully architectured site structure, design, and build. The website acts as an overview of all things Gary Neville, from business to broadcasting, to charity and public speaking.
            </p>
          </RevealOnScroll>

          {/* Row 3: Challenges + Contribution */}
          <div className="flex items-start mt-14">
            <RevealOnScroll animation="slide-right" duration={0.8} className="flex flex-1 flex-col gap-3 items-start">
              <p className="font-montserrat font-medium text-[24px] leading-[1.05] text-white m-0">
                Challenges
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex gap-4 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
                  <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0">
                    Lorem ipsum dolor sit amet
                  </p>
                </div>
                <div className="flex gap-4 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
                  <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0">
                    Lorem ipsum dolor sit amet
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll animation="slide-left" delay={0.15} duration={0.8} className="flex flex-1 flex-col gap-3 items-start">
              <p className="font-montserrat font-medium text-[24px] leading-[1.05] text-white m-0">
                Contribution
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex gap-4 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
                  <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0">
                    Lorem ipsum dolor sit amet
                  </p>
                </div>
                <div className="flex gap-4 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
                  <p className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0">
                    Lorem ipsum dolor sit amet
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Mobile (< lg) */}
      <div className="lg:hidden">
        <div className="px-6 pt-4 pb-4">
          {/* Block 1: Title + Metadata */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <div className="flex flex-col gap-4">
              <p className="font-montserrat font-medium text-[16px] leading-[1.05] text-white m-0">
                Refreshing Gary Neville&apos;s digital presence
              </p>
              <div className="flex items-start">
                <div className="flex flex-1 flex-col gap-1 items-start">
                  <p className="font-montserrat font-normal text-[10px] leading-[1.05] text-[#797979] m-0">
                    Client
                  </p>
                  <p className="font-montserrat font-medium text-[12px] leading-[1.05] text-white m-0">
                    Gary Neville
                  </p>
                </div>
                <div className="flex flex-1 flex-col gap-1 items-start">
                  <p className="font-montserrat font-normal text-[10px] leading-[1.05] text-[#797979] m-0">
                    Industry
                  </p>
                  <p className="font-montserrat font-medium text-[12px] leading-[1.05] text-white m-0">
                    Personal Branding
                  </p>
                </div>
                <div className="flex flex-1 flex-col gap-1 items-end">
                  <p className="font-montserrat font-normal text-[10px] leading-[1.05] text-[#797979] m-0">
                    Duration
                  </p>
                  <p className="font-montserrat font-medium text-[12px] leading-[1.05] text-white text-right m-0">
                    12 Weeks
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Block 2: Description */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <p className="font-montserrat font-normal text-[12px] leading-normal text-[#797979] m-0 mt-4">
              We were tasked to reimagine all aspects of the Gary Neville brand, from his personal brand identity through to carefully architectured site structure, design, and build. The website acts as an overview of all things Gary Neville, from business to broadcasting, to charity and public speaking.
            </p>
          </RevealOnScroll>

          {/* Block 3: Challenges + Contribution */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <div className="flex items-start mt-4">
              <div className="flex flex-1 flex-col gap-1 items-start">
                <p className="font-montserrat font-medium text-[12px] leading-[1.05] text-white m-0">
                  Challenges
                </p>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center" style={{ gap: '4.333px' }}>
                    <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
                    <p className="font-montserrat font-normal text-[12px] leading-normal text-[#797979] m-0">
                      Lorem ipsum dolor sit
                    </p>
                  </div>
                  <div className="flex items-center" style={{ gap: '4.333px' }}>
                    <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
                    <p className="font-montserrat font-normal text-[12px] leading-normal text-[#797979] m-0">
                      Lorem ipsum dolor sit
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-1 items-start">
                <p className="font-montserrat font-medium text-[12px] leading-[1.05] text-white m-0">
                  Contribution
                </p>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center" style={{ gap: '4.333px' }}>
                    <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
                    <p className="font-montserrat font-normal text-[12px] leading-normal text-[#797979] m-0">
                      Lorem ipsum dolor sit
                    </p>
                  </div>
                  <div className="flex items-center" style={{ gap: '4.333px' }}>
                    <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
                    <p className="font-montserrat font-normal text-[12px] leading-normal text-[#797979] m-0">
                      Lorem ipsum dolor sit
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
