'use client';

import { useRef, useCallback, useState, useEffect } from 'react';
import { animate } from 'framer-motion';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

interface BlogPost {
  tag: string;
  title: string;
  date: string;
  description: string;
  href?: string;
}

const posts: BlogPost[] = [
  {
    tag: 'Last week',
    title: 'Top Marketing Trends for 2024',
    date: 'September 8, 2024',
    description:
      'Stay ahead of the curve with our roundup of the most impactful marketing trends to watch this year.',
    href: '#',
  },
  {
    tag: 'Last week',
    title: 'Top Marketing Trends for 2024',
    date: 'September 8, 2024',
    description:
      'Stay ahead of the curve with our roundup of the most impactful marketing trends to watch this year.',
    href: '#',
  },
  {
    tag: 'Last week',
    title: 'Top Marketing Trends for 2024',
    date: 'September 8, 2024',
    description:
      'Stay ahead of the curve with our roundup of the most impactful marketing trends to watch this year.',
    href: '#',
  },
  {
    tag: 'Last week',
    title: 'Top Marketing Trends for 2024',
    date: 'September 8, 2024',
    description:
      'Stay ahead of the curve with our roundup of the most impactful marketing trends to watch this year.',
    href: '#',
  },
  {
    tag: 'Last week',
    title: 'Top Marketing Trends for 2024',
    date: 'September 8, 2024',
    description:
      'Stay ahead of the curve with our roundup of the most impactful marketing trends to watch this year.',
    href: '#',
  },
  {
    tag: 'Last week',
    title: 'Top Marketing Trends for 2024',
    date: 'September 8, 2024',
    description:
      'Stay ahead of the curve with our roundup of the most impactful marketing trends to watch this year.',
    href: '#',
  },
];


function DesktopCard({ tag, title, date, description, href = '#' }: BlogPost) {
  return (
    <div
      className="bg-[#181818] flex flex-col gap-[16px] items-start justify-center p-[16px]  rounded-[16px] shrink-0"
      style={{ width: 678 }}
    >
      {/* Image area — h-[332px], inner content 346px wide */}
      <div
        className="relative rounded-[15px] overflow-hidden shrink-0 w-full"
        style={{
          height: 332,
          backgroundImage:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,15,255,0.6) 100%), linear-gradient(90deg, rgb(68,68,68) 0%, rgb(68,68,68) 100%)',
        }}
      >
        {/* Tag badge — absolute top-[12px] left-[12px] */}
        <div className="absolute top-[12px] left-[12px] bg-[rgba(255,255,255,0.1)] flex items-center justify-center px-[16px] py-[10px] rounded-[28px]">
          <span className="font-montserrat font-medium text-[16px] text-white leading-[1.05]">
            {tag}
          </span>
        </div>

        {/* Title overlay — absolute top-[238px] left-[12px] h-[50px] w-[346px] */}
        <div className="absolute left-[12px] w-[289px]" style={{ top: 238, height: 50 }}>
          <p className="absolute inset-0 font-montserrat font-medium text-[36px] text-white leading-[1.05] whitespace-pre-wrap">
            {title}
          </p>
        </div>
      </div>

      {/* Date */}
      <p className="font-montserrat font-normal text-[12px] text-[#747474] leading-[1.5] shrink-0">
        {date}
      </p>

      {/* Title below image — h-[50px] w-[346px] */}
      <div className="relative shrink-0" style={{ height: 50, width: 346 }}>
        <p className="absolute inset-0 font-montserrat font-medium text-[24px] text-white leading-[1.05] whitespace-pre-wrap">
          {title}
        </p>
      </div>

      {/* Description */}
      <p
        className="font-montserrat font-normal text-[12px] text-[#797979] leading-[1.05] shrink-0 whitespace-pre-wrap"
        style={{ minWidth: '100%', width: 'min-content' }}
      >
        {description}
      </p>

      {/* Read more — h-[30px] w-[134px] */}
      <div className="relative shrink-0" style={{ height: 30, width: 150 }}>
        <a
          href={href}
          className="absolute group font-montserrat font-normal text-[16px]  text-[#797979] underline leading-[1.5] decoration-solid hover:text-white hover:no-underline transition-colors duration-200"
          style={{ inset: '0 19.4% 20% 0' }}
        >
          <span className="group-hover:hidden">Read more</span>
          <span className="hidden group-hover:inline ">Explore more</span>
        </a>
      </div>
    </div>
  );
}

function MobileCard({ tag, title, date, description, href = '#' }: BlogPost) {
  return (
    <div
      className="bg-[#181818] flex flex-col gap-[8px] items-start justify-center p-[8px] rounded-[8px] shrink-0"
      style={{ width: 225, height: 370 }}
    >
      {/* Image — h-[200px] rounded-[8px] */}
      <div
        className="relative rounded-[8px] overflow-hidden shrink-0 w-full"
        style={{
          height: 200,
          backgroundImage:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,15,255,0.6) 100%), linear-gradient(90deg, rgb(68,68,68) 0%, rgb(68,68,68) 100%)',
        }}
      >
        {/* Tag badge */}
        <div
          className="absolute bg-[rgba(255,255,255,0.1)] flex items-center justify-center rounded-[16.667px]"
          style={{ top: 7.14, left: 7.14, paddingLeft: 9.524, paddingRight: 9.524, paddingTop: 5.952, paddingBottom: 5.952 }}
        >
          <span className="font-montserrat font-medium text-[10px] text-white leading-[1.05]">
            {tag}
          </span>
        </div>

        {/* Title overlay — inset: top 75.08%, right 3.11%, bottom 3.67%, left 3.35% */}
        <p
          className="absolute font-montserrat font-medium text-[20px] text-white leading-[1.05] whitespace-pre-wrap"
          style={{ inset: '75.08% 3.11% 3.67% 3.35%' }}
        >
          {title}
        </p>
      </div>

      {/* Date */}
      <p className="font-montserrat font-normal text-[12px] text-[#747474] leading-[1.5] shrink-0">
        {date}
      </p>

      {/* Title — w-[205px] */}
      <p
        className="font-montserrat font-medium text-[16px] text-white leading-[1.05] shrink-0 whitespace-pre-wrap"
        style={{ width: 205.328 }}
      >
        {title}
      </p>

      {/* Description */}
      <p
        className="font-montserrat font-normal text-[12px] text-[#797979] leading-[1.05] shrink-0 whitespace-pre-wrap"
        style={{ minWidth: '100%', width: 'min-content' }}
      >
        {description}
      </p>

      {/* Explore more — h-[18px] w-[81px] */}
      <div className="relative shrink-0" style={{ height: 18, width: 81 }}>
        <a
          href={href}
          className="absolute inset-[0_0_40%_0] font-montserrat font-normal text-[12px] text-[#797979] underline leading-[1.5] decoration-solid whitespace-pre-wrap"
        >
          Explore more
        </a>
      </div>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function BlogsLatestSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const CARD_WIDTH = 378;
  const GAP = 36;

  const updateScrollState = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const currentScroll = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const amount = CARD_WIDTH + GAP;
    const target =
      direction === 'right'
        ? Math.min(currentScroll + amount, maxScroll)
        : Math.max(0, currentScroll - amount);

    animate(currentScroll, target, {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (scrollRef.current) scrollRef.current.scrollLeft = v;
      },
    });
  }, []);

  return (
    <section className="bg-[#0f0f0f]">
      {/* ── Desktop (1024px+) ── */}
      <div className="hidden lg:flex flex-col gap-[56px] items-center justify-center py-[48px]">
        {/* "Latest Blogs" heading — px-[120px] */}
        <RevealOnScroll animation="fade-up" className="flex items-center px-[120px] w-full">
          <h2 className="font-montserrat font-bold text-[36px] text-white leading-[1.05] shrink-0">
            Latest Blogs
          </h2>
        </RevealOnScroll>

        {/* Cards — overflow-clip, full width, cards start at left-0 */}
        <RevealOnScroll animation="fade-up" delay={0.1} className="w-full">
        <div
          ref={scrollRef}
          className="overflow-x-scroll  w-full flex gap-[36px] items-start"
          style={{
            height: 551,
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {posts.map((post, i) => (
            <DesktopCard key={i} {...post} />
          ))}
          {/* Right breathing room */}
          <div className="min-w-[80px] shrink-0" aria-hidden />
        </div>
        </RevealOnScroll>

        {/* Navigation arrows — centered, gap-[36px] */}
        <RevealOnScroll
          animation="fade-in"
          delay={0.3}
          className="flex gap-[36px] items-end justify-center px-[10px] py-[15px]"
        >
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className={`size-[24px] transition-all duration-300 ${
              canScrollLeft
                ? 'opacity-100 hover:opacity-60 cursor-pointer'
                : 'opacity-30 cursor-not-allowed'
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className={`size-[24px] transition-all duration-300 ${
              canScrollRight
                ? 'opacity-100 hover:opacity-60 cursor-pointer'
                : 'opacity-30 cursor-not-allowed'
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </RevealOnScroll>
      </div>

      {/* ── Mobile (below 1024px) ── */}
      <div className="lg:hidden flex flex-col gap-[12px] items-center px-[24px] py-8">
        {/* "Latest Blogs" heading */}
        <RevealOnScroll animation="fade-up" className="flex items-center justify-start w-full">
          <h2 className="font-montserrat font-bold text-[18px] text-white leading-[1.05] mb-3">
            Latest Blogs
          </h2>
        </RevealOnScroll>

        {/* Touch-swipeable cards — no arrows, full-bleed scroll */}
        <RevealOnScroll animation="fade-up" delay={0.1} className="w-full">
          <div
            className="flex gap-[12px] overflow-x-auto w-full -mx-6 px-6"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollSnapType: 'x mandatory',
            }}
          >
            {posts.map((post, i) => (
              <div key={i} style={{ scrollSnapAlign: 'start' }}>
                <MobileCard {...post} />
              </div>
            ))}
            {/* Right breathing room */}
            <div className="min-w-[24px] shrink-0" aria-hidden />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
