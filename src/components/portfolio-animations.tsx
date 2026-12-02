"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

type RevealDirection = "" | "left" | "right" | "scale";

function isInOrAboveViewport(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  // Element is at least partially above the bottom of the viewport.
  return rect.top < window.innerHeight;
}

function forceVisible(elements: HTMLElement[]) {
  elements.forEach((el) => {
    if (getComputedStyle(el).visibility === "hidden") {
      gsap.set(el, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
        clearProps: "clipPath",
      });
    }
  });
}

/**
 * Single client wrapper for the home page. All GSAP work lives in one useGSAP
 * scope so server-rendered children stay server components.
 */
export default function PortfolioAnimations({
  children,
}: {
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;

      const q = <T extends HTMLElement>(selector: string) =>
        scope.querySelector<T>(selector);
      const qa = <T extends HTMLElement>(selector: string) =>
        gsap.utils.toArray<T>(selector, scope);

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          canHover: "(hover: hover) and (pointer: fine)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, canHover, reduce } = context.conditions as {
            desktop: boolean;
            canHover: boolean;
            reduce: boolean;
          };

          // Reduced motion: no animation at all. The CSS hide rule is inside a
          // no-preference media query, so content is already fully visible.
          if (reduce) return;

          const cleanups: Array<() => void> = [];

          try {
            // 1. Scroll progress bar -------------------------------------------------
            const progress = q<HTMLElement>("[data-progress]");
            if (progress) {
              gsap.fromTo(
                progress,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: document.documentElement,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true,
                  },
                }
              );
            }

            // 2. Nav: hide on scroll down, show on scroll up -------------------------
            const nav = q<HTMLElement>("[data-nav]");
            if (nav) {
              let lastY = window.scrollY;
              let isHidden = false;

              const setHidden = (hidden: boolean) => {
                if (hidden === isHidden) return;
                isHidden = hidden;
                gsap.to(nav, {
                  yPercent: hidden ? -100 : 0,
                  duration: 0.3,
                  ease: "power2.out",
                  overwrite: true,
                });
              };

              const onScroll = () => {
                const y = window.scrollY;
                const delta = y - lastY;

                // Never hide the nav while the mobile menu is open.
                if (nav.dataset.menuOpen === "true" || y <= 0) {
                  setHidden(false);
                } else if (delta > 4) {
                  setHidden(true);
                } else if (delta < -4) {
                  setHidden(false);
                }

                lastY = y;
              };

              window.addEventListener("scroll", onScroll, { passive: true });
              cleanups.push(() =>
                window.removeEventListener("scroll", onScroll)
              );
            }

            // 3. Hero intro ----------------------------------------------------------
            const hero = q<HTMLElement>("[data-hero='section']");
            if (hero) {
              // Hero section itself stays visible; its children animate.
              gsap.set(hero, { autoAlpha: 1 });

              const badge = q("[data-hero='badge']");
              const hello = q("[data-hero='hello']");
              const name = q<HTMLElement>("[data-hero='name']");
              const title = q("[data-hero='title']");
              const bio = q("[data-hero='bio']");
              const meta = q("[data-hero='meta']");
              const cta = q("[data-hero='cta']");
              const socials = q("[data-hero='socials']");
              const image = q<HTMLElement>("[data-hero='image']");
              const float = q<HTMLElement>("[data-hero='float']");

              let split: SplitText | null = null;
              if (name) {
                split = new SplitText(name, { type: "words,chars" });
                cleanups.push(() => split?.revert());
                gsap.set(name, { autoAlpha: 1 });
                gsap.set(split.chars, { yPercent: 100, autoAlpha: 0 });
              }

              const copyParts = [badge, hello, title, bio, meta, cta, socials].filter(
                Boolean
              );
              gsap.set(copyParts, { autoAlpha: 0, y: 24 });

              if (image) {
                gsap.set(image, {
                  autoAlpha: 0,
                  scale: 0.92,
                  clipPath: "inset(0% 0% 0% 100%)",
                });
              }
              if (float) gsap.set(float, { autoAlpha: 0, yPercent: 20 });

              const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

              if (badge) {
                intro.to(badge, { autoAlpha: 1, y: 0, duration: 0.6 });
              }
              if (hello) {
                intro.to(
                  hello,
                  { autoAlpha: 1, y: 0, duration: 0.6 },
                  "-=0.35"
                );
              }
              if (split) {
                intro.to(
                  split.chars,
                  {
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 0.7,
                    stagger: 0.04,
                  },
                  "-=0.35"
                );
              }

              const copy = [title, bio, meta].filter(Boolean);
              if (copy.length) {
                intro.to(
                  copy,
                  { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 },
                  "-=0.4"
                );
              }

              const actions = [cta, socials].filter(Boolean);
              if (actions.length) {
                intro.to(
                  actions,
                  { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 },
                  "-=0.4"
                );
              }

              if (image) {
                intro.to(
                  image,
                  {
                    autoAlpha: 1,
                    scale: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 1,
                    ease: "expo.out",
                  },
                  "-=0.5"
                );
              }
              if (float) {
                intro.to(
                  float,
                  { autoAlpha: 1, yPercent: 0, duration: 0.6 },
                  "-=0.6"
                );
              }

              if (!desktop) intro.timeScale(1.25);

              // Gentle looping float, started once the intro has settled.
              if (float) {
                gsap.to(float, {
                  yPercent: -12,
                  duration: 2.4,
                  delay: 2.6,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                });
              }

              // Photo parallax is desktop only.
              if (desktop) {
                const parallax = q("[data-parallax]");
                if (parallax) {
                  gsap.to(parallax, {
                    yPercent: -8,
                    ease: "none",
                    scrollTrigger: {
                      trigger: hero,
                      start: "top top",
                      end: "bottom top",
                      scrub: true,
                    },
                  });
                }
              }
            }

            // 4. Stats counters ------------------------------------------------------
            qa<HTMLElement>("[data-count]").forEach((el) => {
              const target = Number(el.dataset.count);
              if (!Number.isFinite(target)) return;

              const value = { current: 0 };
              const render = () => {
                el.textContent = `${Math.round(value.current)}+`;
              };
              render();
              gsap.to(value, {
                current: target,
                duration: 1.6,
                snap: { current: 1 },
                ease: "power2.out",
                onUpdate: render,
                onComplete: () => {
                  el.textContent = `${target}+`;
                },
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            });

            // 5. Generic reveals -----------------------------------------------------
            const reveals = qa<HTMLElement>("[data-reveal]");
            if (reveals.length) {
              const y = desktop ? 48 : 24;

              reveals.forEach((el) => {
                const direction = (el.dataset.reveal || "") as RevealDirection;
                const from: gsap.TweenVars = { autoAlpha: 0, y };

                // Horizontal offsets only make sense on wider screens.
                if (desktop && direction === "left") from.x = -48;
                if (desktop && direction === "right") from.x = 48;
                if (direction === "scale") from.scale = 0.92;

                gsap.set(el, from);
              });

              const revealBatch = (batch: Element[]) =>
                gsap.to(batch, {
                  autoAlpha: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  duration: 0.8,
                  stagger: 0.1,
                  ease: "power3.out",
                  overwrite: true,
                });

              ScrollTrigger.batch(reveals, {
                start: "top 88%",
                batchMax: 4,
                onEnter: revealBatch,
                onEnterBack: revealBatch,
                onLeave: revealBatch,
              });
            }

            // 6. Skills chips, popped in per group -----------------------------------
            qa<HTMLElement>("[data-skill-group]").forEach((group) => {
              const chips = gsap.utils.toArray<HTMLElement>(
                "[data-chip]",
                group
              );
              if (!chips.length) return;

              gsap.set(chips, { autoAlpha: 0, scale: 0.8, y: 10 });
              const tween = gsap.to(chips, {
                autoAlpha: 1,
                scale: 1,
                y: 0,
                duration: 0.5,
                ease: "back.out(1.7)",
                stagger: 0.04,
                paused: true,
              });

              ScrollTrigger.create({
                trigger: group,
                start: "top 88%",
                toggleActions: "play none none none",
                onEnter: () => tween.play(),
                onLeave: () => {
                  // Anti-blank: if scrolled past quickly, complete the tween.
                  tween.progress(1);
                },
              });
            });

            // 7. Experience line (scrubbed) ------------------------------------------
            const lineWrap = q<HTMLElement>("[data-line-wrap]");
            const line = q<HTMLElement>("[data-line]");
            if (lineWrap && line) {
              gsap.fromTo(
                line,
                { scaleY: 0, transformOrigin: "top center" },
                {
                  scaleY: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: lineWrap,
                    start: "top 80%",
                    end: "bottom 70%",
                    scrub: true,
                  },
                }
              );
            }

            // 8. Magnetic buttons (fine pointers only) -------------------------------
            if (canHover) {
              qa<HTMLElement>("[data-magnetic]").forEach((el) => {
                const xTo = gsap.quickTo(el, "x", {
                  duration: 0.4,
                  ease: "power3.out",
                });
                const yTo = gsap.quickTo(el, "y", {
                  duration: 0.4,
                  ease: "power3.out",
                });

                const onMove = (event: PointerEvent) => {
                  const rect = el.getBoundingClientRect();
                  xTo((event.clientX - rect.left - rect.width / 2) * 0.25);
                  yTo((event.clientY - rect.top - rect.height / 2) * 0.25);
                };
                const onLeave = () => {
                  xTo(0);
                  yTo(0);
                };

                el.addEventListener("pointermove", onMove);
                el.addEventListener("pointerleave", onLeave);
                cleanups.push(() => {
                  el.removeEventListener("pointermove", onMove);
                  el.removeEventListener("pointerleave", onLeave);
                  gsap.set(el, { clearProps: "x,y" });
                });
              });
            }

            // 9. Refresh after layout settles ----------------------------------------
            const onLoad = () => ScrollTrigger.refresh();
            window.addEventListener("load", onLoad);
            cleanups.push(() => window.removeEventListener("load", onLoad));

            if (typeof document.fonts !== "undefined") {
              let cancelled = false;
              document.fonts.ready.then(() => {
                if (!cancelled) ScrollTrigger.refresh();
              });
              cleanups.push(() => {
                cancelled = true;
              });
            }

            // 10. Hash navigation: reveal everything so the jump is never blank ------
            const revealAllForHash = () => {
              forceVisible(qa<HTMLElement>("[data-reveal], [data-hero]"));
              qa<HTMLElement>("[data-chip]").forEach((chip) => {
                if (getComputedStyle(chip).visibility === "hidden") {
                  gsap.set(chip, { autoAlpha: 1, scale: 1, y: 0 });
                }
              });
              qa<HTMLElement>("[data-count]").forEach((el) => {
                const target = Number(el.dataset.count);
                if (Number.isFinite(target)) el.textContent = `${target}+`;
              });
            };

            if (window.location.hash) {
              revealAllForHash();
              requestAnimationFrame(revealAllForHash);
              window.setTimeout(revealAllForHash, 250);
              window.setTimeout(revealAllForHash, 1000);
            }

            const onHashChange = () => {
              revealAllForHash();
              window.setTimeout(revealAllForHash, 250);
              window.setTimeout(revealAllForHash, 1000);
            };
            window.addEventListener("hashchange", onHashChange);
            cleanups.push(() =>
              window.removeEventListener("hashchange", onHashChange)
            );

            // 11. Safety net: after load + 5s, force visible any animated element ----
            // still hidden that is above or inside the viewport.
            const failsafe = () => {
              window.setTimeout(() => {
                const targets = qa<HTMLElement>(
                  "[data-reveal], [data-hero], [data-chip]"
                );
                targets.forEach((el) => {
                  if (
                    getComputedStyle(el).visibility === "hidden" &&
                    isInOrAboveViewport(el)
                  ) {
                    gsap.set(el, {
                      autoAlpha: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      clearProps: "clipPath",
                    });
                  }
                });
                // Counters must always show the final value.
                qa<HTMLElement>("[data-count]").forEach((el) => {
                  const target = Number(el.dataset.count);
                  if (Number.isFinite(target)) {
                    el.textContent = `${target}+`;
                  }
                });
                ScrollTrigger.refresh();
              }, 5000);
            };

            if (document.readyState === "complete") {
              failsafe();
            } else {
              window.addEventListener("load", failsafe, { once: true });
              cleanups.push(() =>
                window.removeEventListener("load", failsafe)
              );
            }
          } catch (error) {
            // Safety fallback: if setup fails, unhide everything.
            console.error("Portfolio animations setup failed:", error);
            forceVisible(qa<HTMLElement>("[data-reveal], [data-hero]"));
            qa<HTMLElement>("[data-chip]").forEach((chip) => {
              chip.style.visibility = "visible";
              chip.style.opacity = "1";
            });
          }

          return () => {
            cleanups.forEach((cleanup) => cleanup());
            cleanups.length = 0;
          };
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} data-portfolio-animations>
      <div
        data-progress
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary"
        style={{ transform: "scaleX(0)" }}
      />
      {children}
    </div>
  );
}
