'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

type Project = {
  id: number;
  year: string;
  location: string;
  name: string;
};

// All 18 projects
const allProjects: Project[] = [
  { id: 1, year: '2025', location: 'Egypt', name: 'Fathy Mahmoud' },
  { id: 2, year: '2025', location: 'Egypt', name: 'WeComm' },
  { id: 3, year: '2025', location: 'Saudi Arabia', name: '@40' },
  { id: 4, year: '2025', location: 'Egypt', name: 'Afifi Law' },
  { id: 5, year: '2025', location: 'Saudi Arabia', name: 'Musa&Palm' },
  { id: 6, year: '2025', location: 'Saudi Arabia', name: 'Naier' },
  { id: 7, year: '2025', location: 'Saudi Arabia', name: 'O2' },
  { id: 8, year: '2025', location: 'Egypt', name: 'Tacit App' },
  { id: 9, year: '2025', location: 'Saudi Arabia', name: 'Yax' },
  { id: 10, year: '2025', location: 'Saudi Arabia', name: 'Gamma Zone' },
  { id: 11, year: '2025', location: 'Saudi Arabia', name: 'Zaytona' },
  { id: 12, year: '2025', location: 'Saudi Arabia', name: 'Digital Surgery' },
  { id: 13, year: '2025', location: 'Saudi Arabia', name: 'GSMS' },
  { id: 14, year: '2024', location: 'Saudi Arabia', name: 'Vandy Vellucci' },
  { id: 15, year: '2024', location: 'Egypt', name: 'North' },
  { id: 16, year: '2024', location: 'Amman', name: 'Microcare' },
  { id: 17, year: '2024', location: 'Saudi Arabia', name: 'WRXWeb' },
  { id: 18, year: '2024', location: 'Egypt', name: 'Regal IES Cairo' },
];

// Desktop: Split into 2 pages of 9 cards each (3x3 grid)
const desktopPages = [
  {
    col1: [allProjects[0], allProjects[3], allProjects[6]], // 1, 4, 7
    col2: [allProjects[1], allProjects[4], allProjects[7]], // 2, 5, 8
    col3: [allProjects[2], allProjects[5], allProjects[8]], // 3, 6, 9
  },
  {
    col1: [allProjects[9], allProjects[12], allProjects[15]], // 10, 13, 16
    col2: [allProjects[10], allProjects[13], allProjects[16]], // 11, 14, 17
    col3: [allProjects[11], allProjects[14], allProjects[17]], // 12, 15, 18
  },
];

// Mobile: Split into 3 pages of 6 cards each (2x3 grid)
const mobilePages = [
  {
    col1: [allProjects[0], allProjects[2], allProjects[4]], // 1, 3, 5
    col2: [allProjects[1], allProjects[3], allProjects[5]], // 2, 4, 6
  },
  {
    col1: [allProjects[6], allProjects[8], allProjects[10]], // 7, 9, 11
    col2: [allProjects[7], allProjects[9], allProjects[11]], // 8, 10, 12
  },
  {
    col1: [allProjects[12], allProjects[14], allProjects[16]], // 13, 15, 17
    col2: [allProjects[13], allProjects[15], allProjects[17]], // 14, 16, 18
  },
];

function ProjectCard({ id, year, location, name, isMobile = false }: Project & { isMobile?: boolean }) {
  return (
    <div className="group flex flex-col shrink-0 w-full cursor-pointer" tabIndex={0}>
      {/* Image Container with hover overlay */}
      <div className={`relative w-full overflow-hidden ${isMobile ? 'rounded-lg' : 'rounded-2xl'}`}
        style={{ aspectRatio: '400/300' }}
      >
        <Image
          src={`/our-work/client${id}.png`}
          alt={name}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0"
          sizes={isMobile ? '163px' : '(max-width: 1024px) 163px, 400px'}
        />

        {/* Completely black overlay */}
        <div
          className={`absolute inset-0 ${isMobile ? 'rounded-lg' : 'rounded-2xl'} bg-black opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300`}
          aria-hidden="true"
        />

        {/* Circular blue "View" button — centered over the image on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
          <div
            className={`rounded-full bg-[#000FFF] flex items-center justify-center ${
              isMobile ? 'w-7.5 h-7.5' : 'w-8.75 h-8.75'
            }`}
          >
            <p className={`font-montserrat font-medium text-white text-center m-0 ${
              isMobile ? 'text-[6px]' : 'text-[9px]'
            }`}>
              View
            </p>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className={`flex flex-col ${isMobile ? 'gap-1 mt-4' : 'gap-1 mt-4'}`}>
        <div className={`flex items-center ${isMobile ? 'gap-1' : 'gap-2'}`}>
          <p
            className={`font-montserrat font-normal leading-[1.05] text-[#797979] m-0 ${
              isMobile ? 'text-[10px]' : 'text-[16px]'
            }`}
          >
            {year}
          </p>
          <div
            className="rounded-full shrink-0 bg-[#797979]"
            style={{
              width: isMobile ? '4px' : '6px',
              height: isMobile ? '4px' : '6px'
            }}
          />
          <p
            className={`font-montserrat font-normal leading-[1.05] text-[#797979] m-0 ${
              isMobile ? 'text-[10px]' : 'text-[16px]'
            }`}
          >
            {location}
          </p>
        </div>
        <p
          className={`font-montserrat font-medium leading-[1.05] text-white m-0 ${
            isMobile ? 'text-[16px]' : 'text-[20px]'
          }`}
        >
          {name}
        </p>
      </div>
    </div>
  );
}

export default function OurWorkSection() {
  const [desktopPage, setDesktopPage] = useState(0); // 0 or 1 (2 pages)
  const [mobilePage, setMobilePage] = useState(0); // 0, 1, or 2 (3 pages)

  const currentDesktopData = desktopPages[desktopPage];
  const currentMobileData = mobilePages[mobilePage];

  return (
    <section className="bg-black">
      {/* Desktop (lg+) */}
      <div className="hidden lg:block">
        <div className="mx-auto max-w-360 px-30 pt-14 pb-14">
          {/* Section Header */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <div className="flex flex-col gap-3 mb-8">
              <div className="flex gap-3 items-center">
                <div
                  className="rounded-full shrink-0 bg-[#FFE70B]"
                  style={{ width: 32.972, height: 32 }}
                  aria-hidden="true"
                />
                <h1 className="font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0">
                  Our Work
                </h1>
              </div>
              <p
                className="font-montserrat font-normal text-[20px] leading-normal text-[#797979] m-0 mb-12"
                style={{ maxWidth: '504.5px' }}
              >
                Explore the diverse range of projects that demonstrate our creativity and expertise
              </p>
            </div>
          </RevealOnScroll>

          {/* 3-column masonry grid */}
          <div className="flex gap-6 items-start">
            {/* Column 1 — no top offset */}
            <RevealOnScroll animation="slide-right" delay={0.2} duration={0.8} className="flex-1">
              <div className="flex flex-col gap-8">
                {currentDesktopData.col1.map((p) => (
                  <Link key={p.id} href="/work">
                    <ProjectCard {...p} />
                  </Link>
                ))}
              </div>
            </RevealOnScroll>

            {/* Column 2 — 80px top offset */}
            <RevealOnScroll animation="fade-up" delay={0.3} duration={0.8} className="flex-1">
              <div className="flex flex-col gap-8 pt-20">
                {currentDesktopData.col2.map((p) => (
                  <Link key={p.id} href="/work">
                    <ProjectCard {...p} />
                  </Link>
                ))}
              </div>
            </RevealOnScroll>

            {/* Column 3 — no top offset */}
            <RevealOnScroll animation="slide-left" delay={0.4} duration={0.8} className="flex-1">
              <div className="flex flex-col gap-8">
                {currentDesktopData.col3.map((p) => (
                  <Link key={p.id} href="/work">
                    <ProjectCard {...p} />
                  </Link>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Pagination */}
          <div className="flex gap-9 items-center justify-center mt-10">
            <button
              onClick={() => setDesktopPage(0)}
              disabled={desktopPage === 0}
              className="w-6 h-6 flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
              aria-label="Previous page"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => setDesktopPage(1)}
              disabled={desktopPage === 1}
              className="w-6 h-6 flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
              aria-label="Next page"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile (< lg) */}
      <div className="lg:hidden">
        <div className="px-6 pt-8 pb-8">
          {/* Section Header */}
          <RevealOnScroll animation="fade-up" duration={0.8}>
            <div className="flex flex-col gap-2 mb-6">
              <div className="flex gap-1.5 items-center">
                <div
                  className="rounded-full shrink-0 bg-[#FFE70B]"
                  style={{ width: 16, height: 16 }}
                  aria-hidden="true"
                />
                <h1 className="font-montserrat font-bold text-[26px] leading-[1.05] text-white m-0">
                  Our Work
                </h1>
              </div>
              <p className="font-montserrat font-normal text-[12px] leading-normal text-[#797979] m-0">
                Explore the diverse range of projects that demonstrate our creativity and expertise
              </p>
            </div>
          </RevealOnScroll>

          {/* 2-column masonry grid */}
          <div className="flex gap-4 items-start">
            {/* Column 1 — no top offset */}
            <RevealOnScroll animation="slide-right" delay={0.2} duration={0.8} className="flex-1">
              <div className="flex flex-col gap-4">
                {currentMobileData.col1.map((p) => (
                  <Link key={p.id} href="/work">
                    <ProjectCard {...p} isMobile />
                  </Link>
                ))}
              </div>
            </RevealOnScroll>

            {/* Column 2 — 56px top offset */}
            <RevealOnScroll animation="slide-left" delay={0.3} duration={0.8} className="flex-1">
              <div className="flex flex-col gap-4 pt-14">
                {currentMobileData.col2.map((p) => (
                  <Link key={p.id} href="/work">
                    <ProjectCard {...p} isMobile />
                  </Link>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Pagination */}
          <div className="flex gap-6 items-center justify-center mt-6">
            <button
              onClick={() => setMobilePage(Math.max(0, mobilePage - 1))}
              disabled={mobilePage === 0}
              className="w-4 h-4 flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 13L5 8L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => setMobilePage(Math.min(2, mobilePage + 1))}
              disabled={mobilePage === 2}
              className="w-4 h-4 flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
              aria-label="Next page"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 13L11 8L6 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
