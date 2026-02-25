'use client';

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

const imageBg =
  'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,15,255,0.6) 100%), linear-gradient(90deg, rgb(68,68,68) 0%, rgb(68,68,68) 100%)';

// ─── Desktop: Full-width horizontal featured card ──────────────────────────────
function HorizontalCard({ tag, title, date, description, href = '#' }: BlogPost) {
  return (
    <div className="bg-[#181818] flex gap-[16px] items-stretch pl-[16px] pr-[24px] py-[16px] rounded-[16px] w-full">
      {/* Left: image */}
      <div
        className="flex-1 min-w-0 h-[281px] rounded-[15px] overflow-hidden relative"
        style={{ backgroundImage: imageBg }}
      >
        <div className="absolute top-3 left-3 bg-[rgba(255,255,255,0.1)] flex items-center justify-center px-4 py-2.5 rounded-[28px]">
          <span className="font-montserrat font-medium text-[16px] text-white leading-[1.05]">
            {tag}
          </span>
        </div>
        <p className="absolute bottom-3 left-3 font-montserrat font-medium text-[36px] text-white leading-[1.05] whitespace-pre-line">
         { "Top Marketing \nTrends for 2024"}

        </p>
      </div>

      {/* Right: text content */}
      <div className="flex-1 min-w-0 flex flex-col gap-[16px] justify-center">
        <p className="font-montserrat font-normal text-[12px] text-[#797979] leading-[1.5]">
          {date}
        </p>
        <p className="font-montserrat font-medium text-[32px] text-white leading-[1.05]">
          {title}
        </p>
        <p className="font-montserrat font-normal text-[16px] text-[#797979] leading-[1.05]">
          {description}
        </p>
        <div className="flex justify-end mt-auto">
          <a
            href={href}
            className="font-montserrat font-normal text-[16px] text-[#797979] underline leading-[1.5] decoration-solid hover:text-white transition-colors duration-200"
          >
            Read more
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Desktop: Grid card (used in 3-column rows) ────────────────────────────────
function GridCard({ tag, title, date, description, href = '#' }: BlogPost) {
  return (
    <div className="bg-[#181818] flex flex-col gap-[16px] p-[16px] rounded-[16px] flex-1 min-w-0">
      {/* Image */}
      <div
        className="h-[220px] rounded-[15px] overflow-hidden relative shrink-0 w-full"
        style={{ backgroundImage: imageBg }}
      >
        <div className="absolute top-3 left-3 bg-[rgba(255,255,255,0.1)] flex items-center justify-center px-4 py-2.5 rounded-[28px]">
          <span className="font-montserrat font-medium text-[16px] text-white leading-[1.05]">
            {tag}
          </span>
        </div>
        <p className="absolute bottom-3 left-3 font-montserrat font-medium text-[24px] text-white leading-[1.05] whitespace-pre-line">
            { "Top Marketing \nTrends for 2024"} 
        </p>
      </div>

      <p className="font-montserrat font-normal text-[12px] text-[#747474] leading-[1.5]">
        {date}
      </p>
      <p className="font-montserrat font-medium text-[24px] text-white leading-[1.05]">
        {title}
      </p>
      <p className="font-montserrat font-normal text-[12px] text-[#797979] leading-[1.05]">
        {description}
      </p>
      <a
        href={href}
        className="font-montserrat font-normal text-[16px] text-[#797979] underline leading-[1.5] decoration-solid hover:text-white transition-colors duration-200 mt-auto"
      >
        Read more
      </a>
    </div>
  );
}

// ─── Mobile: Full-width stacked card ──────────────────────────────────────────
function MobileCard({ tag, title, date, description, href = '#' }: BlogPost) {
  return (
    <div className="bg-[#181818] flex flex-col gap-[8px] p-[8px] rounded-[8px] w-full">
      {/* Image */}
      <div
        className="h-[200px] rounded-[8px] overflow-hidden relative shrink-0 w-full"
        style={{ backgroundImage: imageBg }}
      >
        <div className="absolute top-2 left-2 bg-[rgba(255,255,255,0.1)] flex items-center justify-center px-2.5 py-1.5 rounded-2xl">
          <span className="font-montserrat font-medium text-[10px] text-white leading-[1.05]">
            {tag}
          </span>
        </div>
        <p className="absolute bottom-3 left-3 font-montserrat font-medium text-[20px] text-white leading-[1.05] whitespace-pre-line  ">
            { "Top Marketing \nTrends for 2024"} 
        </p>
      </div>

      <p className="font-montserrat font-normal text-[12px] text-[#747474] leading-[1.5]">
        {date}
      </p>
      <p className="font-montserrat font-medium text-[16px] text-white leading-[1.05]">
        {title}
      </p>
      <p className="font-montserrat font-normal text-[12px] text-[#797979] leading-[1.05] w-full">
        {description}
      </p>
      <a
        href={href}
        className="font-montserrat font-normal text-[12px] text-[#797979] underline leading-[1.5] decoration-solid"
      >
        Explore more
      </a>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function BlogsAllPostsSection() {
  // Desktop layout: [featured] [3-col row] [3-col row] [featured]
  // posts[0] = featured top, posts[1-3] = row 1, posts[4-6] = row 2, posts[7] = featured bottom
  const featuredTop = posts[0];
  const row1 = posts.slice(1, 4);
  const row2 = posts.slice(4, 7);
  const featuredBottom = posts[7];

  return (
    <section className="bg-[#0f0f0f]">
      {/* ── Desktop (1024px+) ── */}
      <div className="hidden lg:flex flex-col gap-[24px] items-start px-[120px] py-[48px]">
        {/* Featured top */}
        <RevealOnScroll animation="fade-up" className="w-full">
          <HorizontalCard {...featuredTop} />
        </RevealOnScroll>

        {/* Row 1: 3 grid cards */}
        <div className="flex gap-[24px] items-stretch w-full">
          {row1.map((post, i) => (
            <RevealOnScroll
              key={i}
              animation="fade-up"
              delay={i * 0.1}
              className="flex-1 min-w-0 flex"
            >
              <GridCard {...post} />
            </RevealOnScroll>
          ))}
        </div>

        {/* Row 2: 3 grid cards */}
        <div className="flex gap-[24px] items-stretch w-full">
          {row2.map((post, i) => (
            <RevealOnScroll
              key={i}
              animation="fade-up"
              delay={i * 0.1}
              className="flex-1 min-w-0 flex"
            >
              <GridCard {...post} />
            </RevealOnScroll>
          ))}
        </div>

        {/* Featured bottom */}
        <RevealOnScroll animation="fade-up" className="w-full">
          <HorizontalCard {...featuredBottom} />
        </RevealOnScroll>
      </div>

      {/* ── Mobile (below 1024px) ── */}
      <div className="lg:hidden flex flex-col gap-[16px] px-[24px] py-[32px]">
        {posts.map((post, i) => (
          <RevealOnScroll key={i} animation="fade-up" delay={i * 0.05}>
            <MobileCard {...post} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
