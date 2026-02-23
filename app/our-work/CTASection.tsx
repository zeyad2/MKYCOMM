import Image from 'next/image';
import LetsTalkButton from '@/components/ui/LetsTalkButton';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function CTASection() {
  return (
    <>
      {/* Text Section with Inline Image */}
      <section className="relative w-full bg-black overflow-hidden">
        <div className="relative w-full h-auto">
          {/* Desktop: 1440px viewport - Text: 64px, Width: 985px, Image: 124.8px x 64px */}
          {/* Mobile: 390px viewport - Text: 24px, Width: 348px, Image: 47.776px x 24.501px */}
          <div className="relative w-full flex items-center justify-center pt-[7.29px] pb-[clamp(40px,5.56vw,80px)] [@media(min-width:1440px)]:pb-20 [@media(max-width:390px)]:pb-10">
            <RevealOnScroll animation="slide-left" delay={.6} duration={1}>
              <h2 className="font-montserrat font-bold text-white text-center leading-[1.3] text-[clamp(24px,6.15vw,64px)] w-[clamp(348px,68.4vw,985px)] [@media(min-width:1440px)]:text-[64px] [@media(min-width:1440px)]:w-[985px] [@media(max-width:390px)]:text-2xl [@media(max-width:390px)]:w-[348px]">
                <span className="block">Ready to see</span>
                <span className="block relative inline-flex items-center justify-center gap-[clamp(8px,0.83vw,12px)] [@media(min-width:1440px)]:gap-3 [@media(max-width:390px)]:gap-2">
                  <span className="inline-block whitespace-nowrap ml-[clamp(-10px,-2.08vw,-30px)] [@media(min-width:1440px)]:-ml-[30px] [@media(max-width:390px)]:-ml-[10px]">strategy</span>

                  {/* Embedded Image - Growth */}
                  <span className="relative inline-block overflow-hidden w-[clamp(47.776px,8.67vw,124.8px)] h-[clamp(24.501px,4.44vw,64px)] [@media(min-width:1440px)]:w-[124.8px] [@media(min-width:1440px)]:h-16 [@media(max-width:390px)]:w-[47.776px] [@media(max-width:390px)]:h-[24.501px]">
                    <Image
                      src="/our-work/inline-img.png"
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </span>

                  <span className="inline-block whitespace-nowrap">in motion?</span>
                </span>
              </h2>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Background Image Section with Let's Talk Button */}
      <section className="relative w-full overflow-hidden">
        {/* Desktop: 600px height, 64px text */}
        {/* Mobile: 320px height, 18px text */}
        <RevealOnScroll animation="slide-right" delay={1} duration={1.5}>
          <div className="relative w-full h-[clamp(320px,83.08vw,810px)] [@media(min-width:1440px)]:h-225 [@media(max-width:390px)]:h-80">
            {/* Background Image */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/our-work/bg-img.png"
                alt=""
                fill
                className="object-cover"
                priority={false}
              />
            </div>


            {/* "Let's Talk" Button */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-[10px]">
              <LetsTalkButton className="font-montserrat font-bold text-white shrink-0 leading-[1.7] text-[clamp(18px,4.62vw,64px)] [@media(min-width:1440px)]:text-[64px] [@media(max-width:390px)]:text-lg" />
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
