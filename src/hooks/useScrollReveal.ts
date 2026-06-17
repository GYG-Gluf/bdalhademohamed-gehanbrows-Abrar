import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  x?: number;
  scale?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  delay?: number;
  start?: string;
  childSelector?: string;
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 40,
      x = 0,
      scale = 1,
      opacity = 0,
      duration = 0.8,
      stagger = 0.1,
      ease = "power3.out",
      delay = 0,
      start = "top 85%",
      childSelector,
    } = options;

    const targets = childSelector
      ? ref.current.querySelectorAll(childSelector)
      : [ref.current];

    const fromVars: gsap.TweenVars = {
      y,
      x,
      scale,
      opacity,
    };

    const toVars: gsap.TweenVars = {
      y: 0,
      x: 0,
      scale: 1,
      opacity: 1,
      duration,
      ease,
      delay,
      stagger,
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: "play none none none",
      },
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(targets, fromVars, toVars);
    }, ref);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}