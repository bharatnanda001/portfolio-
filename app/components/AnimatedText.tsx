'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import React, { useRef } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

function Char({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.62, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.55'],
  });

  const chars = text.split('');
  const total = chars.length;

  return (
    <p ref={containerRef} className={className} style={style}>
      {chars.map((char, i) => {
        const start = i / total;
        const end = (i + 1) / total;
        return (
          <Char
            key={`${i}-${char}`}
            char={char}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
