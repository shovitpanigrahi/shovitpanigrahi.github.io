import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
gsap.registerPlugin(ScrollTrigger);

export function useStory() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "power3.out";
      gsap
        .timeline({ defaults: { ease, duration: 0.85 } })
        .from(".intro > :not(h1), .headline", {
          y: 22,
          autoAlpha: 0,
          stagger: 0.065,
        })
        .from(".console", { opacity: 0, scale: 0.97 }, 0.18);
      gsap.utils
        .toArray<HTMLElement>("main section:not(#home)")
        .forEach((el) => {
          const trigger = { trigger: el, start: "top 90%", once: true };
          gsap.from(
            el.querySelectorAll(
              ":scope > small, :scope > h2, :scope > .split, :scope > .story-opening > *",
            ),
            {
              scrollTrigger: trigger,
              y: 24,
              opacity: 0,
              stagger: 0.09,
              duration: 0.7,
              ease,
            },
          );
          gsap.from(el.querySelector(".rule"), {
            scrollTrigger: trigger,
            scaleX: 0,
            transformOrigin: "left",
            duration: 1,
          });
        });
      gsap.utils.toArray<HTMLElement>(".story-body p").forEach((paragraph) => {
        gsap.from(paragraph, {
          scrollTrigger: { trigger: paragraph, start: "top 94%", once: true },
          opacity: 0,
          y: 14,
          duration: 0.72,
          ease,
        });
      });
      gsap.from(".career-deck", {
        scrollTrigger: {
          trigger: ".career-deck",
          start: "top 93%",
          once: true,
        },
        opacity: 0,
        y: 16,
        duration: 0.65,
        ease,
      });
      const exhibit = gsap.timeline({
        scrollTrigger: { trigger: ".gallery", start: "top 87%", once: true },
        defaults: { duration: 0.65, ease },
      });
      exhibit
        .from(".cert-scene", { opacity: 0 }, 0.22)
        .from(
          ".cert-sheet[data-distance='0'] img",
          { scale: 0.88, y: 18, clearProps: "transform" },
          0.28,
        )
        .from(
          ".cert-sheet[data-distance='1'] img,.cert-sheet[data-distance='2'] img",
          {
            opacity: 0,
            scale: 0.85,
            stagger: 0.06,
            clearProps: "transform,opacity",
          },
          0.44,
        )
        .from(
          ".cert-nav, .cert-summary",
          { opacity: 0, y: 10, stagger: 0.09 },
          0.7,
        );
      gsap.from(".knowledge-stack button", {
        scrollTrigger: {
          trigger: ".knowledge-stack",
          start: "top 93%",
          once: true,
        },
        y: 18,
        opacity: 0,
        stagger: { each: 0.1, from: "end" },
        duration: 0.68,
        ease,
      });
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      resize.observe(document.querySelector("main")!);
      return () => resize.disconnect();
    });
    media.add(
      "(min-width: 1024px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        gsap.to(".field", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        const lenis = new Lenis({
          lerp: 0.16,
          anchors: true,
          prevent: (el) => !!el.closest("dialog,.screen,nav.open,textarea"),
        });
        const tick = (s: number) => lenis.raf(s * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    return () => media.revert();
  }, []);
}
