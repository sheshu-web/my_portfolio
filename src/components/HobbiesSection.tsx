import React from 'react';
import { Cpu, Lightbulb, Music, PenTool } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface HobbyItem {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HOBBIES: HobbyItem[] = [
  {
    number: '01',
    title: 'Music & Guitar',
    description:
      'Music is one of my favourite ways to express myself. I enjoy playing guitar, discovering evergreen songs, and learning melodies that I can play in my own style.',
    icon: Music,
  },
  {
    number: '02',
    title: 'Drawing & Creativity',
    description:
      'I enjoy drawing, experimenting with ideas, playing with visual styles, and bringing imagination onto paper. Sometimes the best ideas start with a simple sketch.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'AI & Technology',
    description:
      "I'm curious about how technology is changing the creative world. I enjoy exploring AI tools, experimenting with new technologies, and discovering new ways to turn ideas into reality.",
    icon: Cpu,
  },
  {
    number: '04',
    title: 'Exploring New Ideas',
    description:
      'I love trying new things, experimenting with creative concepts, and challenging myself to learn something different. Every new experiment is an opportunity to improve.',
    icon: Lightbulb,
  },
];

export const HobbiesSection: React.FC = () => {
  return (
    <section
      id="hobbies"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto text-center mb-14 sm:mb-20 md:mb-24">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 150px)' }}
          >
            Beyond the Screen
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={24}>
          <p
            className="mt-6 sm:mt-8 font-semibold uppercase tracking-wider text-[#0C0C0C]"
            style={{ fontSize: 'clamp(1rem, 2.2vw, 1.6rem)' }}
          >
            A little creativity, a little music, and a lot of curiosity.
          </p>
        </FadeIn>

        <FadeIn delay={0.16} y={20}>
          <p
            className="mt-4 mx-auto max-w-2xl font-light leading-relaxed text-[#0C0C0C]/65"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.18rem)' }}
          >
            Not everything I create happens on a computer. I love exploring
            different forms of creativity, learning new things, and finding
            inspiration in everyday experiences.
          </p>
        </FadeIn>
      </div>

      {/* 2x2 Minimal Editorial Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 border-t border-[#0C0C0C]/15">
        {HOBBIES.map((hobby, index) => {
          const Icon = hobby.icon;
          const isRightCol = index % 2 === 1;
          return (
            <FadeIn key={hobby.number} delay={index * 0.08} y={28}>
              <div
                className={`h-full py-10 sm:py-12 flex flex-col gap-4 border-b border-[#0C0C0C]/15 ${
                  isRightCol
                    ? 'md:pl-12 md:border-l md:border-[#0C0C0C]/15'
                    : 'md:pr-12'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="font-black leading-none text-[#0C0C0C] tabular-nums"
                    style={{ fontSize: 'clamp(2.5rem, 6vw, 76px)' }}
                  >
                    {hobby.number}
                  </span>
                  <Icon className="w-6 h-6 text-[#0C0C0C]/45 shrink-0" />
                </div>

                <h3
                  className="font-semibold uppercase tracking-wide text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1.1rem, 2vw, 1.65rem)' }}
                >
                  {hobby.title}
                </h3>

                <p
                  className="font-light leading-relaxed text-[#0C0C0C]/65"
                  style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)' }}
                >
                  {hobby.description}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* Closing Reflection */}
      <FadeIn delay={0.18} y={24}>
        <div className="max-w-3xl mx-auto mt-16 sm:mt-20 text-center flex flex-col items-center gap-3">
          <h3 className="text-base sm:text-lg font-semibold uppercase tracking-widest text-[#0C0C0C]">
            A Few Things That Make Me, Me
          </h3>
          <p
            className="font-light leading-relaxed text-[#0C0C0C]/65"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.18rem)' }}
          >
            Music keeps me inspired. Creativity keeps me curious. Technology
            keeps me exploring.
          </p>
          <p
            className="mt-2 font-bold uppercase tracking-wider text-[#0C0C0C]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
          >
            Always learning. Always creating. Always experimenting.
          </p>
        </div>
      </FadeIn>
    </section>
  );
};
