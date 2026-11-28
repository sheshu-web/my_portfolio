import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type AllowedTag = 'div' | 'section' | 'article' | 'header' | 'nav' | 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'li';

type DynamicMotionComponent = React.ComponentType<
  HTMLMotionProps<'div'> & { children?: React.ReactNode }
>;

const motionComponents: Record<AllowedTag, DynamicMotionComponent> = {
  div: motion.create('div') as DynamicMotionComponent,
  section: motion.create('section') as DynamicMotionComponent,
  article: motion.create('article') as DynamicMotionComponent,
  header: motion.create('header') as DynamicMotionComponent,
  nav: motion.create('nav') as DynamicMotionComponent,
  p: motion.create('p') as DynamicMotionComponent,
  h1: motion.create('h1') as DynamicMotionComponent,
  h2: motion.create('h2') as DynamicMotionComponent,
  h3: motion.create('h3') as DynamicMotionComponent,
  span: motion.create('span') as DynamicMotionComponent,
  li: motion.create('li') as DynamicMotionComponent,
};

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: AllowedTag;
  className?: string;
  style?: React.CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
  style,
}) => {
  const Component = motionComponents[as];

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </Component>
  );
};
