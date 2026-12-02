import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis = null;

export function getLenis() {
  return globalLenis;
}

export function stopLenis() {
  if (globalLenis) {
    globalLenis.stop();
  }
}

export function startLenis() {
  if (globalLenis) {
    globalLenis.start();
  }
}

export function resetLenis() {
  if (globalLenis) {
    globalLenis.stop();
    globalLenis.scrollTo(0, { immediate: true, force: true });
    globalLenis.start();
  }
}

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      // Lower lerp = silkier wheel/trackpad interpolation without feeling floaty.
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      autoResize: true,
    });

    globalLenis = lenis;
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    // Synchronize Lenis with GSAP's ticker
    const update = (time) => {
      lenis.raf(time * 1000);
    };
    
    gsap.ticker.add(update);
    // Keep GSAP's default lag smoothing: disabling it makes scroll jump after dropped frames.

    return () => {
      if (globalLenis === lenis) {
        globalLenis = null;
        window.__lenis = null;
      }
      lenis.destroy();
      gsap.ticker.remove(update);
    };
  }, []);
}
