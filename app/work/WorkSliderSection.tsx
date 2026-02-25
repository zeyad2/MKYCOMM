'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

const projects = [
  { id: 1,  year: '2025', location: 'Egypt',        name: 'Fathy Mahmoud'    },
  { id: 2,  year: '2025', location: 'Egypt',        name: 'WeComm'           },
  { id: 3,  year: '2025', location: 'Saudi Arabia', name: '@40'              },
  { id: 4,  year: '2025', location: 'Egypt',        name: 'Afifi Law'        },
  { id: 5,  year: '2025', location: 'Saudi Arabia', name: 'Musa&Palm'        },
  { id: 6,  year: '2025', location: 'Saudi Arabia', name: 'Naier'            },
  { id: 7,  year: '2025', location: 'Saudi Arabia', name: 'O2'               },
  { id: 8,  year: '2025', location: 'Egypt',        name: 'Tacit App'        },
  { id: 9,  year: '2025', location: 'Saudi Arabia', name: 'Yax'              },
  { id: 10, year: '2025', location: 'Saudi Arabia', name: 'Gamma Zone'       },
  { id: 11, year: '2025', location: 'Saudi Arabia', name: 'Zaytona'          },
  { id: 12, year: '2025', location: 'Saudi Arabia', name: 'Digital Surgery'  },
  { id: 13, year: '2025', location: 'Saudi Arabia', name: 'GSMS'             },
  { id: 14, year: '2024', location: 'Saudi Arabia', name: 'Vandy Vellucci'   },
  { id: 15, year: '2024', location: 'Egypt',        name: 'North'            },
  { id: 16, year: '2024', location: 'Amman',        name: 'Microcare'        },
  { id: 17, year: '2024', location: 'Saudi Arabia', name: 'WRXWeb'           },
  { id: 18, year: '2024', location: 'Egypt',        name: 'Regal IES Cairo'  },
];

// Desktop: scroll until last 3 cards are fully visible (18 - 3 = 15)
const MAX_DESKTOP_INDEX = projects.length - 3;
const CARD_WIDTH = 400;
const CARD_GAP = 24;

export default function WorkSliderSection() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => setIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setIndex((i) => Math.min(MAX_DESKTOP_INDEX, i + 1));

  return (
    <section className="bg-black overflow-hidden">
      <style>{`.work-slider-track::-webkit-scrollbar { display: none; }`}</style>
      {/* ── Desktop (lg+) ── */}
      <div className="hidden lg:block">
        {/* Header */}
        <RevealOnScroll animation="fade-up" duration={0.8}>
          <div className="mx-auto max-w-360 pl-30 pt-14 pb-14">
            <div className="flex gap-3 items-center">
              <div
                className="rounded-full shrink-0 bg-[#FFE70B]"
                style={{ width: 32.972, height: 32 }}
                aria-hidden="true"
              />
              <h2 className="font-montserrat font-bold text-[36px] leading-[1.05] text-white m-0">
                Explore our projects
              </h2>
            </div>
          </div>
        </RevealOnScroll>

        {/* Slider track — starts at pl-30 (120px), overflows right */}
        <RevealOnScroll animation="slide-left" delay={0.1} duration={0.8}>
          <div className="overflow-hidden">
            <div
              className="flex gap-6 items-start transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                paddingLeft: '120px',
                transform: `translateX(${-index * (CARD_WIDTH + CARD_GAP)}px)`,
              }}
            >
              {projects.map((p) => (
                <Link key={p.id} href="/work" className="flex flex-col gap-4 shrink-0 w-[400px] group">
                  {/* Image */}
                  <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: '400/300' }}>
                    <Image
                      src={`/our-work/client${p.id}.png`}
                      alt={p.name}
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-0"
                      sizes="400px"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-[35px] h-[35px] rounded-full bg-[#000FFF] flex items-center justify-center">
                        <p className="font-montserrat font-medium text-white text-[9px] text-center m-0">View</p>
                      </div>
                    </div>
                  </div>
                  {/* Metadata */}
                  <div className="flex flex-col gap-1">
                    <div className="flex gap-2 items-center">
                      <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">{p.year}</p>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#797979] shrink-0" />
                      <p className="font-montserrat font-normal text-[16px] leading-[1.05] text-[#797979] m-0">{p.location}</p>
                    </div>
                    <p className="font-montserrat font-medium text-[20px] leading-[1.05] text-white m-0">{p.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Controls */}
        <div className="mx-auto max-w-360 flex gap-9 items-center justify-center pt-14 pb-14">
          <button
            onClick={handlePrev}
            disabled={index === 0}
            className="w-6 h-6 flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
            aria-label="Previous"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            disabled={index === MAX_DESKTOP_INDEX}
            className="w-6 h-6 flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
            aria-label="Next"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile (< lg) ── */}
      <div className="lg:hidden py-6">
        {/* Header */}
        <RevealOnScroll animation="fade-up" duration={0.8}>
          <div className="flex gap-3 items-center pl-6 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFE70B] shrink-0" aria-hidden="true" />
            <h2 className="font-montserrat font-bold text-[16px] leading-[1.05] text-white m-0">
              Explore our projects
            </h2>
          </div>
        </RevealOnScroll>

        {/* Scrollable slider with gradient fades */}
        <div className="relative">
          {/* Left fade */}
          <div
            className="absolute left-0 inset-y-0 w-[120px] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, black, transparent)' }}
          />
          {/* Right fade */}
          <div
            className="absolute right-0 inset-y-0 w-[120px] z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, black, transparent)' }}
          />

          {/* Scrollable track */}
          <div
            className="work-slider-track flex gap-4 items-start overflow-x-auto overflow-y-hidden px-6 h-[169px]"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
          >
            {projects.map((p) => (
              <Link key={p.id} href="/work" className="flex flex-col gap-4 shrink-0 w-[163px]">
                {/* Image */}
                <div className="relative w-full rounded-lg overflow-hidden" style={{ aspectRatio: '400/300' }}>
                  <Image
                    src={`/our-work/client${p.id}.png`}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="163px"
                  />
                </div>
                {/* Metadata */}
                <div className="flex flex-col gap-1">
                  <div className="flex gap-1 items-center">
                    <p className="font-montserrat font-normal text-[10px] leading-[1.05] text-[#797979] m-0">{p.year}</p>
                    <div className="w-1 h-1 rounded-full bg-[#797979] shrink-0" />
                    <p className="font-montserrat font-normal text-[10px] leading-[1.05] text-[#797979] m-0">{p.location}</p>
                  </div>
                  <p className="font-montserrat font-medium text-[16px] leading-[1.05] text-white m-0">{p.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
