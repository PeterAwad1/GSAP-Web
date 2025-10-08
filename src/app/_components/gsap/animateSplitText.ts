'use client';

import { gsap } from 'gsap';
import {} from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

export function runSplitTextAnimation(selector: string | HTMLElement) {
  if (typeof window === 'undefined') return;

  const element =
    typeof selector === 'string' ? document.querySelector(selector) : selector;

  if (!element) return;

  const split = new SplitText(element, { type: 'chars' });
  const chars = split.chars;

  gsap.from(chars, {
    yPercent: 130,
    stagger: 0.05,
    ease: 'back.out',
    duration: 1,
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      markers: false,
    },
  });

  const observer = new MutationObserver(() => {
    if (!document.body.contains(element)) {
      split.revert();
      observer.disconnect();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}
