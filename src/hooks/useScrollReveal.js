import { useEffect, useRef, useState } from "react";

const parallaxTargets = new Set();
let parallaxFrame = 0;
let parallaxListenersAttached = false;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function requestParallaxUpdate() {
  if (parallaxFrame || typeof window === "undefined") return;
  parallaxFrame = window.requestAnimationFrame(() => {
    parallaxFrame = 0;
    if (prefersReducedMotion()) {
      parallaxTargets.forEach((target) =>
        target.node.style.setProperty("--parallax-y", "0px")
      );
      return;
    }

    const viewportHeight = window.innerHeight;

    parallaxTargets.forEach((target) => {
      if (!target.visible) return;
      const bounds = target.node.getBoundingClientRect();
      const distanceFromCenter =
        bounds.top + bounds.height / 2 - viewportHeight / 2;
      const range = (viewportHeight + bounds.height) / 2;
      const progress = Math.max(-1, Math.min(1, distanceFromCenter / range));
      const offset = Math.max(
        -target.maxOffset,
        Math.min(target.maxOffset, progress * target.maxOffset * 0.65)
      );
      target.node.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
    });
  });
}

function attachParallaxListeners() {
  if (parallaxListenersAttached) return;
  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate, { passive: true });
  parallaxListenersAttached = true;
}

function detachParallaxListeners() {
  if (!parallaxListenersAttached || parallaxTargets.size > 0) return;
  window.removeEventListener("scroll", requestParallaxUpdate);
  window.removeEventListener("resize", requestParallaxUpdate);
  if (parallaxFrame) window.cancelAnimationFrame(parallaxFrame);
  parallaxFrame = 0;
  parallaxListenersAttached = false;
}

export function useScrollReveal({
  threshold = 0.12,
  rootMargin = "0px 0px -40px 0px",
  once = true,
  stagger = 0,
  index = 0,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      prefersReducedMotion()
  );

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (once) {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer.unobserve(entry.target);
            }
          } else {
            setIsVisible(entry.isIntersecting);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [index, once, rootMargin, threshold]);

  return {
    ref,
    isVisible,
    style:
      stagger > 0
        ? { "--reveal-delay": `${Math.min(index * stagger, 280)}ms` }
        : undefined,
  };
}

export function useScrollParallax(maxOffset = 16) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;

    const target = { node, maxOffset, visible: false };
    let observer;

    if (typeof IntersectionObserver === "undefined") {
      target.visible = true;
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          target.visible = entry.isIntersecting;
          if (target.visible) requestParallaxUpdate();
        },
        { rootMargin: "100px 0px" }
      );
      observer.observe(node);
    }

    parallaxTargets.add(target);
    attachParallaxListeners();
    requestParallaxUpdate();

    return () => {
      observer?.disconnect();
      parallaxTargets.delete(target);
      node.style.removeProperty("--parallax-y");
      detachParallaxListeners();
    };
  }, [maxOffset]);

  return ref;
}

export function useScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;

    let frame = 0;
    const update = () => {
      if (prefersReducedMotion()) {
        node.style.transform = "scaleX(0)";
        return;
      }
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0;
        node.style.transform = `scaleX(${progress})`;
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

export function updatePointerPosition(event) {
  if (event.pointerType === "touch") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - bounds.left}px`
  );
  event.currentTarget.style.setProperty(
    "--my",
    `${event.clientY - bounds.top}px`
  );
}
