import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<CharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-20 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = useMemo(() => {
    const splitWords = text.split(' ');
    const totalChars = text.length;
    let charIndex = 0;

    return splitWords.map((word, wordIdx) => {
      const chars = word.split('').map((char) => {
        const start = charIndex / totalChars;
        const end = Math.min(1, (charIndex + 1) / totalChars);
        charIndex += 1;
        return { char, range: [start, end] as [number, number] };
      });
      // account for space between words
      if (wordIdx < splitWords.length - 1) {
        charIndex += 1;
      }
      return { word, chars };
    });
  }, [text]);

  return (
    <p
      ref={containerRef}
      className={className}
      style={style}
      aria-label={text}
    >
      {words.map((item, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {item.chars.map((c, cIdx) => (
            <AnimatedChar
              key={cIdx}
              char={c.char}
              progress={scrollYProgress}
              range={c.range}
            />
          ))}
          {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </p>
  );
};
