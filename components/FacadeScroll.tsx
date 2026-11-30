"use client";

// Ouverture de l'accueil : la caméra fait le tour de la façade de la boutique à l'heure bleue,
// image par image, au rythme du défilement, puis avance jusqu'à la porte d'entrée, où l'on voit les
// tissus derrière la vitre. Les images viennent du rendu Blender de la façade (projection du
// bâtiment, pas une photo). Ensuite, la plongée dans le wax prend le relais.
import { useEffect, useRef } from "react";

const FRAMES = 200;
const ARC = 125; // images du tour de façade ; les suivantes avancent vers la porte
const src = (i: number) => `/facade/${String(i + 1).padStart(3, "0")}.webp`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from));

export default function FacadeScroll() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const part = (name: string) => el.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const intro = part("intro");
    const outro = part("outro");
    const hint = part("hint");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Chargement : la première et la dernière image d'abord, puis le reste dans l'ordre.
    const images: (HTMLImageElement | null)[] = Array(FRAMES).fill(null);
    let shown = -1;
    const load = (i: number) =>
      new Promise<void>((done) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          images[i] = img;
          if (shown < 0 || Math.abs(i - want) < Math.abs(shown - want)) draw();
          done();
        };
        img.onerror = () => done();
        img.src = src(i);
      });

    // Image recadrée pour remplir l'écran, centrée sur le bâtiment (un peu à gauche au début du tour,
    // puis au centre, sur la porte).
    let want = still ? FRAMES - 1 : 0;
    const draw = () => {
      // L'image voulue, sinon la plus proche déjà chargée.
      let i = -1;
      for (let d = 0; d < FRAMES && i < 0; d++) {
        if (images[want - d]) i = want - d;
        else if (images[want + d]) i = want + d;
      }
      const img = i >= 0 ? images[i] : null;
      if (!img) return;
      shown = i;
      const { width: w, height: h } = cv;
      const s = Math.max(w / img.width, h / img.height);
      const focus = 0.42 + 0.08 * Math.min(1, i / (ARC - 1));
      const dw = img.width * s;
      const dx = Math.min(0, Math.max(w - dw, w / 2 - dw * focus));
      ctx.drawImage(img, dx, (h - img.height * s) / 2, dw, img.height * s);
    };

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
      draw();
    };

    const render = (p: number) => {
      want = Math.round(span(p, 0, 0.94) * (FRAMES - 1));
      if (want !== shown) draw();
      intro.style.opacity = String(1 - span(p, 0.08, 0.2));
      hint.style.opacity = String(1 - span(p, 0, 0.05));
      const o = span(p, 0.86, 0.96);
      outro.style.opacity = String(o);
      outro.style.transform = `translateY(${(1 - o) * 24}px)`;
    };

    size();
    (async () => {
      await Promise.all([load(want), load(FRAMES - 1)]);
      if (still) return;
      for (let start = 0; start < FRAMES; start += 6) {
        await Promise.all(Array.from({ length: 6 }, (_, k) => start + k).filter((i) => i < FRAMES && !images[i]).map(load));
      }
    })();
    if (still) {
      intro.style.opacity = "1";
      return;
    }

    let target = 0;
    let current = -1;
    let frame = 0;
    const tick = () => {
      current = current < 0 ? target : current + (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0005) current = target;
      render(current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const { top, height } = el.getBoundingClientRect();
      target = clamp(-top / (height - innerHeight));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      size();
      onScroll();
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} aria-label="La boutique à Dakar" className="facade-scroll relative bg-ink text-paper">
      <div className="facade-scroll-stage sticky top-16 h-[calc(100svh-4rem)] overflow-hidden md:top-20 md:h-[calc(100svh-5rem)]">
        <canvas
          ref={canvas}
          role="img"
          aria-label="La façade de la boutique Soumaya à la tombée de la nuit, puis sa porte d'entrée, avec les rouleaux de wax derrière la vitre"
          className="absolute inset-0 h-full w-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink/60" />

        <div data-part="intro" className="absolute inset-x-0 top-[6%] px-4 text-center [text-shadow:0_2px_24px_rgb(27_31_75/0.7)]">
          <p className="font-display text-5xl uppercase leading-[0.9] sm:text-7xl">Soumaya Boutique</p>
          <p className="mx-auto mt-3 max-w-md text-base text-paper/90">Tissus, parfums et accessoires, à Dakar.</p>
        </div>
        <p
          data-part="hint"
          className="facade-scroll-hint absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-sm text-paper/80"
        >
          Faites défiler
          <span className="h-8 w-px bg-paper/60" aria-hidden="true" />
        </p>
        <div
          data-part="outro"
          className="facade-scroll-outro absolute inset-x-0 bottom-[10%] px-6 text-center opacity-0 [text-shadow:0_2px_24px_rgb(27_31_75/0.7)]"
        >
          <p className="font-display text-4xl uppercase leading-none sm:text-6xl">Entrez</p>
          <p className="mx-auto mt-3 max-w-md text-base text-paper/90">Les tissus vous attendent. Continuez pour plonger dans le wax.</p>
        </div>
      </div>
    </section>
  );
}
