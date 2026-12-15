'use client';
import { useEffect, useRef, useState } from 'react';

const steps = [
  ['Mirror', 'The switch or TAP copies industrial traffic to the sensor’s capture interface.'],
  ['Decode', 'Protocol analyzers turn packets into operations: reads, writes, restarts, sessions.'],
  ['Explain', 'Configurable rules flag changes and keep the evidence attached to the alert.'],
] as const;

// The page's one authored motion moment: a copied packet's path through the sensor.
// Content stays visible by default; it is only hidden once script has run and motion is allowed.
export default function Pipeline() {
  const list = useRef<HTMLOListElement>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'shown'>('idle');
  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * .85) return;
    setState('armed');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setState('shown'); observer.disconnect(); }
    }, { rootMargin: '0px 0px -20% 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <ol ref={list} className="pipeline" data-state={state}>
    {steps.map(([title, body], i) => <li key={title} style={{ '--i': i } as React.CSSProperties}>
      <span className="step">{i + 1}</span><h3>{title}</h3><p>{body}</p>
    </li>)}
  </ol>;
}
