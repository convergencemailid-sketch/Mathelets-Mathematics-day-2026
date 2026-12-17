import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Navbar subtle entrance animation.
 */
export function animateNavbar(containerRef) {
  if (!containerRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.from('.navbar-animate', {
      y: -12,
      opacity: 0,
      duration: 0.45,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }, containerRef);

  return () => ctx.revert();
}

/**
 * Hero staggered heading, CTA, Ramanujan portrait reveal, and subtle math symbol drift.
 */
export function animateHero(containerRef) {
  if (!containerRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.from('.hero-reveal', {
      y: 14,
      opacity: 0,
      duration: 0.38,
      stagger: 0.05,
      clearProps: 'transform,opacity',
    })
      .from(
        '.hero-portrait-reveal',
        {
          y: 14,
          scale: 0.98,
          opacity: 0,
          duration: 0.42,
          clearProps: 'transform,opacity',
        },
        0.08
      )
      .from(
        '.hero-cta-reveal',
        {
          y: 10,
          opacity: 0,
          duration: 0.35,
          stagger: 0.05,
          clearProps: 'transform,opacity',
        },
        0.12
      );

    gsap.to('.math-float-slow', {
      y: -8,
      duration: 3.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: {
        each: 0.55,
        from: 'random',
      },
    });
  }, containerRef);

  return () => ctx.revert();
}

/**
 * Event selection header, notice, and cards scroll reveal.
 */
export function animateEventSection(containerRef) {
  if (!containerRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.from('.notice-reveal', {
      y: 14,
      opacity: 0,
      duration: 0.42,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.notice-reveal',
        start: 'top 94%',
        once: true,
      },
    });

    gsap.from('.events-header-reveal', {
      y: 14,
      opacity: 0,
      duration: 0.42,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.events-header-reveal',
        start: 'top 94%',
        once: true,
      },
    });

    gsap.from('.urgency-notice-reveal', {
      y: 16,
      scale: 0.985,
      opacity: 0,
      duration: 0.45,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.urgency-notice-reveal',
        start: 'top 94%',
        once: true,
      },
    });

    gsap.from('.event-card-reveal', {
      y: 18,
      opacity: 0,
      duration: 0.42,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.events-grid',
        start: 'top 94%',
        once: true,
      },
    });

    gsap.from('.rulebook-card-reveal', {
      y: 16,
      opacity: 0,
      duration: 0.42,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.rulebook-card-reveal',
        start: 'top 94%',
        once: true,
      },
    });
  }, containerRef);

  const rafId = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  return () => {
    cancelAnimationFrame(rafId);
    ctx.revert();
  };
}

/**
 * Registration form entrance animation.
 */
export function animateFormEntrance(containerRef) {
  if (!containerRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.from('.form-entrance', {
      y: 16,
      opacity: 0,
      duration: 0.42,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }, containerRef);

  return () => ctx.revert();
}

/**
 * Success screen icon and card entrance animation.
 */
export function animateSuccessView(containerRef) {
  if (!containerRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline();
    tl.from('.success-card-reveal', {
      y: 18,
      opacity: 0,
      duration: 0.42,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }).from(
      '.success-icon-pop',
      {
        scale: 0.65,
        opacity: 0,
        duration: 0.42,
        ease: 'back.out(1.7)',
        clearProps: 'transform,opacity',
      },
      '-=0.2'
    );
  }, containerRef);

  return () => ctx.revert();
}
