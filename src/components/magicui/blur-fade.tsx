"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type MarginType = string;

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: MarginType;
  blur?: string;
}

export default function BlurFade({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  inView = false,
  inViewMargin = "-50px",
  blur = "6px",
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const hiddenY = variant?.hidden?.y ?? yOffset;
  const visibleY = variant?.visible?.y ?? -yOffset;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      // On the home page, PortfolioAnimations owns the reveal choreography.
      // Skip this animation to avoid double-hiding/double-animating elements.
      if (el.closest("[data-portfolio-animations]")) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(el, { autoAlpha: 1, y: visibleY });
        return;
      }

      gsap.set(el, {
        autoAlpha: 0,
        y: hiddenY,
        willChange: "transform, opacity",
      });

      const animationProps = {
        autoAlpha: 1,
        y: visibleY,
        duration,
        delay: 0.04 + delay,
        ease: "power3.out",
        clearProps: "willChange",
      };

      if (inView) {
        gsap.to(el, {
          ...animationProps,
          scrollTrigger: {
            trigger: el,
            start: `top bottom${inViewMargin.startsWith("-") ? inViewMargin : `-=${inViewMargin}`}`,
            once: true,
          },
        });
      } else {
        gsap.to(el, animationProps);
      }
    },
    {
      scope: ref,
      dependencies: [
        delay,
        duration,
        yOffset,
        inView,
        inViewMargin,
        hiddenY,
        visibleY,
      ],
    }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
