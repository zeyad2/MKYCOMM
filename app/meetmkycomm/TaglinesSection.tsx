'use client';

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

// Controls how much of the upper card gets covered (0 to 1)
// 1.0 = covers everything below the title
// 0.5 = covers half the body area
const SLIDE_COVER = 0.9;

interface CardData {
  dotColor: string;
  title: string;
  body: string;
  bgDesktop: string;
  bgMobile: string;
  tagImage: string;
  bgPositionDesktop?: string;
  bgPositionMobile?: string;
}

const CARDS: CardData[] = [
  {
    dotColor: '#000FFF',
    title: 'Where Cultures Converge,\nnot Collide',
    body: `In the heartbeat of MKYCOMM lies our tagline: "Where Cultures Converge, not Collide" Embracing diversity as a cornerstone, we cultivate an environment where cultures harmoniously intersect, fostering collaboration, understanding, and respect. At MKY, we believe that the convergence of cultures enriches our collective narrative, driving innovation and creating a global community where differences are celebrated and valued.`,
    bgDesktop: '/meetmkycomm/test1.jpg',
    bgMobile: '/meetmkycomm/test1.jpg',
    tagImage: '/meetmkycomm/tag2.png',
    bgPositionDesktop: '30% 50%',
    bgPositionMobile: 'center center',
  },
  {
    dotColor: '#FFE70B',
    title: 'Amplifying Brand Voices',
    body: `We excel in the art of "Amplifying Brand Voices." We understand that every brand has a unique story to tell, and our expertise lies in crafting narratives that resonate with authenticity and impact. Through strategic communication and creative prowess, we elevate brand voices, ensuring they are heard loud and clear in the dynamic landscape of today's market. MKYCOMM is your partner in making your brand's message not just heard but remembered.`,
    bgDesktop: '/meetmkycomm/test.jpg',
    bgMobile: '/meetmkycomm/test.jpg',
    tagImage: '/meetmkycomm/tag1.png',
    bgPositionDesktop: '30% 35%',
    bgPositionMobile: 'center center',
  },
];

function TaglineCard({ card, index }: { card: CardData; index: number }) {
  return (
    <div
      className="relative flex h-full overflow-hidden rounded-[8px] md:rounded-2xl
                 p-2 md:pl-6 md:pr-4 md:py-4"
    >
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={card.bgMobile}
          alt=""
          fill
          className="object-cover md:hidden"
          style={{ objectPosition: card.bgPositionMobile ?? 'center center' }}
          sizes="342px"
          priority={index === 0}
        />
        <Image
          src={card.bgDesktop}
          alt=""
          fill
          className="object-cover hidden md:block"
          style={{ objectPosition: card.bgPositionDesktop ?? 'center center' }}
          sizes="1200px"
          priority={index === 0}
        />
        <div className="absolute inset-0 bg-[rgba(15,15,15,0.8)]" />
      </div>

      {/* Content */}
      <div className="relative flex flex-col h-full items-start justify-center
                      gap-[5px] w-full
                      md:gap-4 md:w-[504px] md:shrink-0">
        {/* Dot + title */}
        <div data-card-title className="flex items-center gap-[2.5px] md:gap-2 shrink-0">
          <div
            className="rounded-full shrink-0 w-[8.75px] h-[8.75px] md:w-7 md:h-7"
            style={{ backgroundColor: card.dotColor }}
          />
          <p className="font-montserrat font-normal text-white leading-[1.05]
                        text-[16px] md:text-[32px] md:whitespace-pre-wrap">
            {card.title}
          </p>
        </div>

        {/* Body */}
        <div data-card-body className="flex-1 flex flex-col items-start justify-end min-h-0 w-full">
          <p className="font-montserrat font-normal text-[#797979] leading-[1.05]
                        text-[12px] max-w-[80%]
                        md:text-[16px] md:max-w-none md:w-[280px]">
            {card.body}
          </p>
        </div>
      </div>

      {/* Tag image */}
      <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4
                      w-[56.25px] h-[34.375px] md:w-[180px] md:h-[110px]">
        <Image src={card.tagImage} alt="" fill className="object-contain" />
      </div>
    </div>
  );
}

export default function TaglinesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const card1WrapRef = useRef<HTMLDivElement>(null);
  const card2WrapRef = useRef<HTMLDivElement>(null);
useGSAP(() => {
  const section = sectionRef.current;
  const card1Wrap = card1WrapRef.current;
  const card2Wrap = card2WrapRef.current;
  if (!section || !card1Wrap || !card2Wrap) return;

  const mm = gsap.matchMedia();

  mm.add({
    isMobile: '(max-width: 767px)',
    isDesktop: '(min-width: 768px)',
  }, (context) => {
    const { isMobile } = context.conditions!;
    const gap = isMobile ? 10 : 40;

    const upperCardEl = isMobile ? card2Wrap : card1Wrap;
    const slidingCardEl = isMobile ? card1Wrap : card2Wrap;

    const titleEl = upperCardEl.querySelector('[data-card-title]') as HTMLElement;
    if (!titleEl) return;

    const titleBottom = titleEl.offsetTop + titleEl.offsetHeight;
    const totalSlide = (upperCardEl.offsetHeight - titleBottom) * SLIDE_COVER + gap;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: isMobile ? "top center" : "top 10%", // Pushes the start down
        end: () => `+=${totalSlide * 1.5}`, // Give it more "room" to breathe
        pin: true,
        scrub: 1, 
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(slidingCardEl, {
      y: -totalSlide,
      ease: 'none',
      force3D: true,
      immediateRender: false, // Prevents GSAP from "pre-calculating" on load
    });

    return () => tl.kill();
  });

  return () => mm.revert();
}, { scope: sectionRef });
  return (
    <section
      ref={sectionRef}
      className="bg-black flex flex-col-reverse
                 px-6 gap-[10px]
                 md:flex-col md:px-[120px] md:pt-[136px] md:pb-[80px] md:gap-10"
    >
      {/* Card 1 — desktop: top (gets covered) · mobile: bottom (slides up) */}
      <div
        ref={card1WrapRef}
        data-card="0"
        className="relative z-20 md:z-10 h-[260px] md:h-[569px]"
      >
        <TaglineCard card={CARDS[0]} index={0} />
      </div>

      {/* Card 2 — desktop: bottom (slides up) · mobile: top (gets covered) */}
      <div
        ref={card2WrapRef}
        data-card="1"
        className="relative z-10 md:z-20 h-[260px] md:h-[460px]"
      >
        <TaglineCard card={CARDS[1]} index={1} />
      </div>
    </section>
  );
}
