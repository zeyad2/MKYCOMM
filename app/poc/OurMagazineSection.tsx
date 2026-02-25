'use client';
import { useRef } from 'react';

import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useGSAP } from '@gsap/react';

import Image from 'next/image';



gsap.registerPlugin(ScrollTrigger);



// ─── Card Data ────────────────────────────────────────────────

const CARDS = [

  {

    title: "What's POC",

    text: "People of Cairo is where we get to say what we all want to say. POC is a lifestyle magazine, speaking to those who believe they don't belong, living on the bright streets of Cairo.",

    image: '/poc/img1.png',

    dotColor: '#FFE70B',

  },

  {

    title: 'Why we exist?',

    text: "MKYCOMM was built by nomads, and having absolutely no power or control, we came to build our channel to speak up and let people know what we seek to achieve.",

    image: '/poc/img2.png',

    dotColor: '#000FFF',

  },

  {

    title: 'What we Bring You',

    text: "We discuss everything we see worth looking at, with our people in mind. Mainly around music, business, fashion, food, and ideologies.",

    image: '/poc/img3.png',

    dotColor: '#FFE70B',

  },

];



// ─── Tunables ─────────────────────────────────────────────────

const STACK_GAP = 60;            // px of title bar left visible per stacked card
const STACK_GAP_MOBILE = 44;     // smaller gap on mobile

const SCROLL_VH_PER_CARD = 80; // vh of scroll per card transition (lower = quicker)



export default function OurMagazineSection() {

  const sectionRef = useRef<HTMLDivElement>(null);

  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);



  // Scroll runway: 100vh for the viewport + scroll distance for each card transition
  const scrollDistance = (CARDS.length - 1) * SCROLL_VH_PER_CARD; // only transitions between cards
  const totalHeight = `${100 + scrollDistance}vh`;



  useGSAP(

    () => {

      const section = sectionRef.current;

      if (!section) return;



      const isMobile = window.innerWidth < 768;

      const gap = isMobile ? STACK_GAP_MOBILE : STACK_GAP;



      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      if (cards.length < 2) return;

      // Explicit scroll distance in px — keeps pin and section height in sync
      const pinDistance = (cards.length - 1) * SCROLL_VH_PER_CARD * window.innerHeight / 100;

      // ── Master timeline pinned to the section ──────────────

      const tl = gsap.timeline({

        scrollTrigger: {

          trigger: section,

          start: 'top top',

          end: `+=${pinDistance}`,

          pin: '.magazine-pin-container',

          scrub: 1,

          // Uncomment for debug:

          // markers: true,

        },

      });



      // For each card after the first, create slide-up + compress-previous

      for (let i = 1; i < cards.length; i++) {

        const enteringCard = cards[i];

        const coveredCard = cards[i - 1];

        const coveredBody = coveredCard.querySelector('.card-body') as HTMLElement;



        // Position label: e.g. "slideCard2" so we can sequence them

        const label = `card${i}`;



        // 1) Slide the entering card up from below the viewport to its stacked position

        tl.fromTo(

          enteringCard,

          { yPercent: 100 },

          {

            yPercent: 0,

            y: gap * i,

            duration: 1,

            ease: 'none',

          },

          label,

        );



        // 2) Compress the card being covered: fade + scale its body content

        tl.to(

          coveredBody,

          {

            opacity: 0,

            scale: 0.92,

            duration: 0.6,

            ease: 'power1.in',

          },

          label,

        );



        // 3) Slightly scale down the covered card for depth

        tl.to(

          coveredCard,

          {

            scale: 1 - i * 0.03,

            duration: 1,

            ease: 'none',

          },

          label,

        );



        // Tighter spacing between card transitions

        tl.addLabel(`after${i}`, `>${0.1}`);

      }

    },

    { scope: sectionRef, dependencies: [] },

  );



  return (

    <section

      ref={sectionRef}

      className="relative z-10 bg-black"

      style={{ height: totalHeight }}

    >

      {/* This inner container gets pinned */}

      <div className="magazine-pin-container h-screen w-full flex items-center justify-center">

        <div className="relative w-full max-w-4xl mx-auto px-4 h-[400px] md:h-[440px] lg:h-[480px]">

          {CARDS.map((card, i) => (

            <div

              key={card.title}

              ref={(el) => { cardsRef.current[i] = el; }}

              className="absolute inset-0 rounded-3xl border border-white/10 bg-[#141414] shadow-[0_-10px_40px_rgba(0,0,0,0.6)] will-change-transform flex flex-col"

              style={{

                zIndex: i + 1,

                ...(i === 0 ? {} : { transform: 'translateY(100%)' }),

              }}

            >

              {/* ── Title bar (always visible when stacked) ── */}

              <div className="card-header flex items-center gap-3 md:gap-4 px-5 md:px-6 pt-4 md:pt-5 pb-1">

                <span

                  className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full shrink-0"

                  style={{ backgroundColor: card.dotColor }}

                />

                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white truncate">

                  {card.title}

                </h2>

              </div>

              {/* ── Body ── */}

              <div className="card-body relative flex-1 origin-top">

                {/* ── Mobile layout: bg image + overlay + text on top ── */}
                <div className="md:hidden relative h-full">
                  <div className="absolute inset-0 rounded-b-3xl overflow-hidden">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-black/70" />
                  </div>
                  <div className="relative z-10 flex flex-col justify-end h-full px-5 pb-5">
                    <p className="text-zinc-300 leading-relaxed text-sm">
                      {card.text}
                    </p>
                  </div>
                </div>

                {/* ── Desktop layout: text left, image right ── */}
                <div className="hidden md:flex flex-row h-full gap-6 px-6 pb-6">
                  <div className="w-1/2 flex flex-col justify-end">
                    <p className="text-zinc-400 leading-relaxed text-base">
                      {card.text}
                    </p>
                  </div>
                  <div className="w-1/2 relative rounded-xl overflow-hidden bg-zinc-800">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                  </div>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}