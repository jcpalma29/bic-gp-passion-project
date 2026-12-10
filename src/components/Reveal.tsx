'use client';

import { useEffect, useRef, useState } from 'react';

type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale' | 'zoom' | 'line-x' | 'line-y';

type RevealProps = {
  children?: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
};

export default function Reveal({ children, variant = 'up', delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = ['reveal', `reveal--${variant}`, visible && 'is-visible', className].filter(Boolean).join(' ');
  const style = delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined;

  return (
    <div ref={ref} className={classes} style={style}>
      {children}
    </div>
  );
}
