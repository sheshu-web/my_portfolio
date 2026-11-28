import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';

interface ServicesSectionProps {
  onOpenContact?: () => void;
}

interface DetailedServiceItem {
  number: string;
  name: string;
  tagline: string;
  highlights: string[];
}

const SERVICES_LIST: DetailedServiceItem[] = [
  {
    number: '01',
    name: 'Graphic Design',
    tagline: 'Creative designs that make brands stand out.',
    highlights: [
      'Social media posters and banners',
      'YouTube thumbnails',
      'Promotional creatives',
      'Advertising designs',
      'Brand visuals',
    ],
  },
  {
    number: '02',
    name: 'Video Editing',
    tagline: 'Turning raw footage into engaging and professional videos.',
    highlights: [
      'Promotional video editing',
      'Product advertisement editing',
      'Instagram Reels and YouTube Shorts',
      'Cinematic edits',
      'Social media video content',
    ],
  },
  {
    number: '03',
    name: '2D & 3D Animation Ads',
    tagline: 'Bringing products, brands, and ideas to life through animation.',
    highlights: [
      '2D animated advertisements',
      '3D product animations',
      'Animated promotional videos',
      'Creative product showcases',
    ],
  },
  {
    number: '04',
    name: 'AI-Powered Motion Graphics',
    tagline:
      'Combining motion design and AI tools to create engaging visual content.',
    highlights: [
      'Animated text and typography',
      'Motion graphic advertisements',
      'AI-generated visual effects',
      'Product motion visuals',
      'Dynamic promotional content',
    ],
  },
  {
    number: '05',
    name: 'Story Videos, Explainers & Cartoon Videos',
    tagline: 'Creating visual stories that explain, entertain, and promote.',
    highlights: [
      'Story-based advertisements',
      'Animated explainer videos',
      'Cartoon videos',
      'Character-based storytelling',
      'Educational and promotional stories',
    ],
  },
  {
    number: '06',
    name: 'Social Media Ads & Content',
    tagline:
      'Helping businesses build their online presence with creative content.',
    highlights: [
      'Instagram and Facebook advertisements',
      'Reels and Stories',
      'Social media post designs',
      'Promotional campaigns',
      'Monthly content creation',
    ],
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section
      id="services"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto text-center mb-14 sm:mb-20 md:mb-24">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            My Services
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={24}>
          <p
            className="mt-6 sm:mt-8 font-semibold uppercase tracking-wider text-[#0C0C0C]"
            style={{ fontSize: 'clamp(1rem, 2.2vw, 1.65rem)' }}
          >
            Creative Ideas. Powerful Visuals. Memorable Stories.
          </p>
        </FadeIn>

        <FadeIn delay={0.16} y={20}>
          <p
            className="mt-4 mx-auto max-w-2xl font-light leading-relaxed text-[#0C0C0C]/65"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.18rem)' }}
          >
            I offer creative digital services that combine design, video
            production, animation, and AI-powered tools to help brands and
            businesses capture attention and communicate their ideas.
          </p>
        </FadeIn>
      </div>

      <div className="max-w-5xl mx-auto">
        {SERVICES_LIST.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.08} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                borderBottom:
                  i === SERVICES_LIST.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : undefined,
              }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0 tabular-nums"
                style={{ fontSize: 'clamp(3rem, 9.5vw, 132px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-3 flex-1">
                <h3
                  className="font-semibold uppercase text-[#0C0C0C] leading-tight tracking-wide"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
                >
                  {service.name}
                </h3>

                <p
                  className="font-normal leading-relaxed max-w-2xl text-[#0C0C0C]/75"
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}
                >
                  {service.tagline}
                </p>

                <ul className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 max-w-2xl">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm sm:text-base font-light text-[#0C0C0C]/65 flex items-baseline gap-2.5"
                    >
                      <span
                        className="text-[#0C0C0C]/35 select-none"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Section Closing Callout */}
      <FadeIn delay={0.15} y={24}>
        <div className="max-w-3xl mx-auto mt-16 sm:mt-20 text-center flex flex-col items-center gap-5">
          <h3
            className="font-bold uppercase tracking-wide text-[#0C0C0C]"
            style={{ fontSize: 'clamp(1.25rem, 2.6vw, 2.1rem)' }}
          >
            Let&rsquo;s Create Something Amazing
          </h3>
          <p
            className="font-light leading-relaxed text-[#0C0C0C]/65 max-w-xl"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
          >
            Have a product, business, or idea to promote? Let&rsquo;s turn it
            into creative content that gets noticed.
          </p>
          {onOpenContact ? (
            <div className="mt-2">
              <ContactButton onClick={onOpenContact} />
            </div>
          ) : null}
        </div>
      </FadeIn>
    </section>
  );
};
