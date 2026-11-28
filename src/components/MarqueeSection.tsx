import React, { useEffect, useMemo, useRef } from 'react';
import { MARQUEE_IMAGES } from '../data/portfolioData';

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const { row1, row2 } = useMemo(() => {
    const first = MARQUEE_IMAGES.slice(0, 11);
    const second = MARQUEE_IMAGES.slice(11);
    return {
      row1: [...first, ...first, ...first],
      row2: [...second, ...second, ...second],
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateTransforms = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTransforms);
      }
    };

    updateTransforms();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="3D motion showcase"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="flex justify-center overflow-visible">
          <div
            ref={row1Ref}
            className="flex flex-nowrap gap-3 shrink-0"
            style={{ willChange: 'transform' }}
          >
            {row1.map((src, index) => (
              <div
                key={`r1-${index}`}
                className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#151515]"
              >
                <img
                  src={src}
                  alt={`3D project preview ${(index % 11) + 1}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-[420px] h-[270px] rounded-2xl object-cover block"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="flex justify-center overflow-visible">
          <div
            ref={row2Ref}
            className="flex flex-nowrap gap-3 shrink-0"
            style={{ willChange: 'transform' }}
          >
            {row2.map((src, index) => (
              <div
                key={`r2-${index}`}
                className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#151515]"
              >
                <img
                  src={src}
                  alt={`3D project preview ${(index % 10) + 12}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-[420px] h-[270px] rounded-2xl object-cover block"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
