import Image from 'next/image';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function ValuesSection() {
  return (
    <section className="bg-black overflow-hidden">

      {/* ── Desktop (lg+) ── */}
      <div className="hidden lg:block">
        <div className="mx-auto px-[120px] max-w-[1440px] py-[80px]">
          <div className="flex gap-[24px] items-start">

            {/* Left column */}
            <RevealOnScroll
              animation="fade-up"
              delay={0}
              className="flex-1 flex flex-col gap-[32px] pt-[80px]"
            >
              {/* Card: Amplification with Intention */}
              <div className="relative h-[650px] overflow-hidden rounded-[16px] bg-[#000FFF]">
                <Image
                  src="/meetmky-vectors/vector1.png"
                  alt=""
                  aria-hidden="true"
                  width={265}
                  height={633}
                  style={{ position: 'absolute', left: -25, top: 247 }}
                />
                <p
                  className="absolute font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0"
                  style={{ top: 40, left: 36, right: 43 }}
                >
                  Amplification<br />with Intention
                </p>
              </div>

              {/* Card: Principle Before Aesthetics */}
              <div className="relative h-[650px] overflow-hidden rounded-[16px] bg-[#000FFF]">
                <div style={{ position: 'absolute', left: 105, top: 39, width: 457, height: 618 }}>
                  <Image
                    src="/meetmky-vectors/vector4.png"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="object-contain"
                  />
                </div>
                <p
                  className="absolute font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0"
                  style={{ bottom: 40, left: 36, right: 43 }}
                >
                  Principle Before<br />Aesthetics
                </p>
              </div>
            </RevealOnScroll>

            {/* Middle column */}
            <RevealOnScroll
              animation="fade-up"
              delay={0.15}
              className="flex-1 flex flex-col gap-[32px]"
            >
              {/* Card: Culture Intelligence */}
              <div className="relative h-[650px] overflow-hidden rounded-[16px] bg-[#000FFF]">
                <Image
                  src="/meetmky-vectors/vector2.png"
                  alt=""
                  aria-hidden="true"
                  width={305}
                  height={658}
                  style={{ position: 'absolute', left: 39, top: 259 }}
                />
                <p
                  className="absolute font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0"
                  style={{ top: 40, left: 36, right: 43 }}
                >
                  Culture<br />Intelligence
                </p>
              </div>

              {/* Card: Legacy Through Clarity */}
              <div className="relative h-[650px] overflow-hidden rounded-[16px] bg-[#000FFF]">
                <Image
                  src="/meetmky-vectors/vector5.png"
                  alt=""
                  aria-hidden="true"
                  width={271}
                  height={467}
                  style={{ position: 'absolute', left: 113, top: 251 }}
                />
                <p
                  className="absolute font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0"
                  style={{ top: 40, left: 36, right: 43 }}
                >
                  Legacy Through<br />Clarity
                </p>
              </div>
            </RevealOnScroll>

            {/* Right column */}
            <RevealOnScroll
              animation="fade-up"
              delay={0.3}
              className="flex-1 flex flex-col gap-[32px] pt-[80px]"
            >
              {/* Card: People-Centric Craft */}
              <div className="relative h-[650px] overflow-hidden rounded-[16px] bg-[#000FFF]">
                <div style={{ position: 'absolute', left: -84, top: -105, width: 447, height: 514 }}>
                  <Image
                    src="/meetmky-vectors/vector3.png"
                    alt=""
                    aria-hidden="true"
                    fill
                    className="object-contain"
                  />
                </div>
                <p
                  className="absolute font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0"
                  style={{ bottom: 40, left: 36, right: 43 }}
                >
                  People-Centric<br />Craft
                </p>
              </div>

              {/* Card: Trusted Leadership */}
              <div className="relative h-[650px] overflow-hidden rounded-[16px] bg-[#000FFF]">
                <Image
                  src="/meetmky-vectors/vector6.png"
                  alt=""
                  aria-hidden="true"
                  width={299}
                  height={400}
                  style={{ position: 'absolute', left: 147, top: 363 }}
                />
                <p
                  className="absolute font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0"
                  style={{ top: 40, left: 36, right: 43 }}
                >
                  Trusted<br />Leadership
                </p>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </div>

      {/* ── Mobile (< lg) ── */}
      <div className="lg:hidden flex gap-[16px] items-start px-[24px] py-[24px]">

        {/* Left column */}
        <RevealOnScroll
          animation="fade-up"
          delay={0}
          className="flex-1 flex flex-col gap-[16px] pt-[32px]"
        >
          <div className="relative h-[302px] overflow-hidden bg-[#000FFF]" style={{ borderRadius: 7.429 }}>
            <Image
              src="/meetmky-vectors/vector1.png"
              alt=""
              aria-hidden="true"
              width={123}
              height={294}
              style={{ position: 'absolute', left: -11.61, top: 114.68 }}
            />
            <p
              className="absolute font-montserrat font-bold text-[18px] leading-[1.05] text-white m-0"
              style={{ top: 19, left: 15, right: 18 }}
            >
              Amplification with Intention
            </p>
          </div>

          <div className="relative h-[302px] overflow-hidden bg-[#000FFF]" style={{ borderRadius: 7.429 }}>
            <Image
              src="/meetmky-vectors/vector4.png"
              alt=""
              aria-hidden="true"
              width={230}
              height={287}
              style={{ position: 'absolute', left: 31, top: 18 }}
            />
            <p
              className="absolute font-montserrat font-bold text-[18px] leading-[1.05] text-white m-0"
              style={{ bottom: 10, left: 13, right: 8 }}
            >
              Principle Before Aesthetics
            </p>
          </div>

          <div className="relative h-[302px] overflow-hidden bg-[#000FFF]" style={{ borderRadius: 7.429 }}>
            <div style={{ position: 'absolute', left: -55, top: -53.86, width: 207.536, height: 238.643 }}>
              <Image
                src="/meetmky-vectors/vector3.png"
                alt=""
                aria-hidden="true"
                fill
                className="object-contain"
              />
            </div>
            <p
              className="absolute font-montserrat font-bold text-[18px] leading-[1.05] text-white m-0"
              style={{ bottom: 18, left: 15, right: 18 }}
            >
              People-Centric Craft
            </p>
          </div>
        </RevealOnScroll>

        {/* Right column */}
        <RevealOnScroll
          animation="fade-up"
          delay={0.15}
          className="flex-1 flex flex-col gap-[16px]"
        >
          <div className="relative h-[302px] overflow-hidden bg-[#000FFF]" style={{ borderRadius: 7.429 }}>
            <Image
              src="/meetmky-vectors/vector2.png"
              alt=""
              aria-hidden="true"
              width={142}
              height={306}
              style={{ position: 'absolute', left: 11, top: 120 }}
            />
            <p
              className="absolute font-montserrat font-bold text-[18px] leading-[1.05] text-white m-0"
              style={{ top: 19, left: 15, right: 18 }}
            >
              Culture Intelligence
            </p>
          </div>

          <div className="relative h-[302px] overflow-hidden bg-[#000FFF]" style={{ borderRadius: 7.429 }}>
            <Image
              src="/meetmky-vectors/vector5.png"
              alt=""
              aria-hidden="true"
              width={126}
              height={217}
              style={{ position: 'absolute', left: 37, top: 114 }}
            />
            <p
              className="absolute font-montserrat font-bold text-[18px] leading-[1.05] text-white m-0"
              style={{ top: 18, left: 15, right: 8 }}
            >
              Legacy Through Clarity
            </p>
          </div>

          <div className="relative h-[302px] overflow-hidden bg-[#000FFF]" style={{ borderRadius: 7.429 }}>
            <Image
              src="/meetmky-vectors/vector6.png"
              alt=""
              aria-hidden="true"
              width={139}
              height={186}
              style={{ position: 'absolute', left: 53, top: 165 }}
            />
            <p
              className="absolute font-montserrat font-bold text-[18px] leading-[1.05] text-white m-0"
              style={{ top: 19, left: 15, right: 18 }}
            >
              Trusted Leadership
            </p>
          </div>
        </RevealOnScroll>

      </div>

    </section>
  );
}
