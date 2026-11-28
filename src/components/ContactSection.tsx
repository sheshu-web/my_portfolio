import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactAvatar, type ContactAvatarMood } from './ContactAvatar';

const WHATSAPP_MESSAGE =
  "Hello Biram, I visited your portfolio and I'm interested in your advertising services. I'd like to discuss a project.";

const WHATSAPP_URL = `https://wa.me/916303422103?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const ContactSection: React.FC = () => {
  const [avatarMood, setAvatarMood] = useState<ContactAvatarMood>('idle');

  return (
    <section
      id="contact"
      className="relative z-10 bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 md:pt-36 pb-10 sm:pb-14"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 10vw, 136px)' }}
          >
            Let&rsquo;s work together
          </h2>
        </FadeIn>

        <FadeIn delay={0.12} y={24}>
          <p
            className="mt-7 sm:mt-9 text-[#D7E2EA] font-light leading-relaxed max-w-[600px]"
            style={{ fontSize: 'clamp(1rem, 1.9vw, 1.3rem)' }}
          >
            Have a product, a brand, or a creative idea? Let&rsquo;s turn it
            into something people notice. Get in touch and let&rsquo;s create
            something amazing together.
          </p>
        </FadeIn>

        {/* Animated Contact Avatar reacting to WhatsApp / Email / Contact hovers */}
        <FadeIn delay={0.16} y={24} className="mt-8 sm:mt-10">
          <ContactAvatar mood={avatarMood} />
        </FadeIn>

        {/* Contact Details */}
        <FadeIn delay={0.22} y={24} className="w-full max-w-3xl mt-10 sm:mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 py-8 border-y border-[#D7E2EA]/15">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/55">
                Name
              </span>
              <span className="text-base sm:text-lg font-medium text-[#D7E2EA]">
                Biram Sheshu
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/55">
                Email
              </span>
              <a
                href="mailto:biramsheshu@gmail.com"
                onMouseEnter={() => setAvatarMood('details')}
                onMouseLeave={() => setAvatarMood('idle')}
                className="text-base sm:text-lg font-medium text-[#D7E2EA] hover:opacity-70 transition-opacity duration-200 break-all"
              >
                biramsheshu@gmail.com
              </a>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/55">
                WhatsApp / Phone
              </span>
              <a
                href="tel:+916303422103"
                onMouseEnter={() => setAvatarMood('details')}
                onMouseLeave={() => setAvatarMood('idle')}
                className="text-base sm:text-lg font-medium text-[#D7E2EA] hover:opacity-70 transition-opacity duration-200 tabular-nums"
              >
                +91 6303422103
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Two Main Contact Buttons */}
        <FadeIn
          delay={0.28}
          y={24}
          className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <Magnet padding={60} magnetStrength={3.5}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setAvatarMood('whatsapp')}
              onMouseLeave={() => setAvatarMood('idle')}
              onFocus={() => setAvatarMood('whatsapp')}
              onBlur={() => setAvatarMood('idle')}
              className="contact-btn inline-flex items-center justify-center cursor-pointer rounded-full px-8 py-3.5 sm:px-10 sm:py-4 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{
                background:
                  'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow:
                  '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid #FFFFFF',
                outlineOffset: '-3px',
              }}
            >
              Contact via WhatsApp
            </a>
          </Magnet>

          <Magnet padding={60} magnetStrength={3.5}>
            <a
              href="mailto:biramsheshu@gmail.com"
              onMouseEnter={() => setAvatarMood('email')}
              onMouseLeave={() => setAvatarMood('idle')}
              onFocus={() => setAvatarMood('email')}
              onBlur={() => setAvatarMood('idle')}
              className="inline-flex items-center justify-center cursor-pointer rounded-full border-2 border-[#D7E2EA] px-8 py-3.5 sm:px-10 sm:py-4 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
            >
              Send an Email
            </a>
          </Magnet>
        </FadeIn>
      </div>

      {/* Minimal Footer */}
      <footer className="max-w-6xl mx-auto mt-20 sm:mt-28 pt-8 border-t border-[#D7E2EA]/15 flex flex-col items-center text-center gap-2">
        <p className="text-base sm:text-lg font-medium uppercase tracking-wider text-[#D7E2EA]">
          Biram Sheshu
        </p>
        <p className="text-xs sm:text-sm font-light tracking-wide text-[#D7E2EA]/65">
          Creative Advertising | AI Video Ads | Graphic Design | Motion Design
        </p>
        <p className="mt-2 text-xs font-light text-[#D7E2EA]/45">
          &copy; 2026 Biram Sheshu. All rights reserved.
        </p>
      </footer>
    </section>
  );
};
