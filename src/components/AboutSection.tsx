import React from 'react';
import { ABOUT_DECORATIONS } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const LEAD_BIO =
  "I'm a creative individual, technology enthusiast, and visual storyteller who loves turning ideas into something people can see, feel, and remember.";

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-28 md:py-32"
      style={{ overflowX: 'clip' }}
    >
      {/* Top-left 3D Moon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0"
      >
        <img
          src={ABOUT_DECORATIONS.topLeft.src}
          alt={ABOUT_DECORATIONS.topLeft.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain block"
        />
      </FadeIn>

      {/* Bottom-left 3D Object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[6%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] z-0"
      >
        <img
          src={ABOUT_DECORATIONS.bottomLeft.src}
          alt={ABOUT_DECORATIONS.bottomLeft.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain block"
        />
      </FadeIn>

      {/* Top-right 3D Lego */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0"
      >
        <img
          src={ABOUT_DECORATIONS.topRight.src}
          alt={ABOUT_DECORATIONS.topRight.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain block"
        />
      </FadeIn>

      {/* Bottom-right 3D Group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none select-none absolute bottom-[6%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] z-0"
      >
        <img
          src={ABOUT_DECORATIONS.bottomRight.src}
          alt={ABOUT_DECORATIONS.bottomRight.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain block"
        />
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center gap-12 sm:gap-16">
        <div className="flex flex-col items-center gap-6 sm:gap-8 text-center">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About Me
            </h2>
          </FadeIn>

          <FadeIn delay={0.1} y={24}>
            <p
              className="text-[#D7E2EA] font-medium uppercase tracking-widest"
              style={{ fontSize: 'clamp(1rem, 2.2vw, 1.65rem)' }}
            >
              Hey, I&rsquo;m Biram Sheshu
            </p>
          </FadeIn>

          <AnimatedText
            text={LEAD_BIO}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[640px]"
            style={{ fontSize: 'clamp(1.05rem, 2.1vw, 1.45rem)' }}
          />

          <FadeIn delay={0.15} y={24}>
            <p
              className="text-[#D7E2EA]/75 font-light text-center leading-relaxed max-w-[640px]"
              style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)' }}
            >
              I&rsquo;m passionate about graphic design, video editing,
              animation, and AI-powered advertising. I enjoy experimenting with
              new creative tools, exploring different visual styles, and
              creating content that helps brands and businesses present
              themselves in a unique way.
            </p>
          </FadeIn>
        </div>

        {/* My Creative Side & My Personality & Goals */}
        <FadeIn delay={0.2} y={28} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-10 border-t border-[#D7E2EA]/15 text-left">
            <div className="flex flex-col gap-3">
              <h3 className="text-lg sm:text-xl font-semibold uppercase tracking-wider text-[#D7E2EA]">
                My Creative Side
              </h3>
              <p className="text-sm sm:text-base font-light leading-relaxed text-[#D7E2EA]/70">
                Creativity is not just about my work; it&rsquo;s also part of my
                everyday life. I enjoy playing guitar, drawing, exploring
                technology, learning new skills, and experimenting with fresh
                ideas.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-lg sm:text-xl font-semibold uppercase tracking-wider text-[#D7E2EA]">
                My Personality &amp; Goals
              </h3>
              <p className="text-sm sm:text-base font-light leading-relaxed text-[#D7E2EA]/70">
                I&rsquo;m curious, creative, and always eager to learn something
                new. I believe every idea has the potential to become something
                amazing with the right creativity and effort. My goal is to
                combine creativity and technology to create meaningful visual
                experiences, help businesses grow, and continuously improve as a
                creative professional.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Closing Statement + CTA */}
        <div className="flex flex-col items-center gap-8 sm:gap-10 pt-2 text-center">
          <FadeIn delay={0.25} y={20}>
            <p
              className="hero-heading font-bold uppercase tracking-wide leading-snug max-w-2xl"
              style={{ fontSize: 'clamp(1.1rem, 2.3vw, 1.85rem)' }}
            >
              I don&rsquo;t just create visuals. I turn ideas into experiences.
            </p>
          </FadeIn>

          <ContactButton onClick={onOpenContact} />
        </div>
      </div>
    </section>
  );
};
