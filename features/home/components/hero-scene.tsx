"use client";

import { useState } from "react";

type HeroSceneProps = {
  posterImage: string;
  posterAlt: string;
};

const angleSteps = [
  { x: -8, y: -12 },
  { x: -3, y: -5 },
  { x: 2, y: 2 },
  { x: 6, y: 9 }
];

export function HeroScene({ posterImage, posterAlt }: HeroSceneProps) {
  const [angleIndex, setAngleIndex] = useState(1);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });

  const activeAngle = angleSteps[angleIndex] ?? angleSteps[1];
  const rotateX = activeAngle.x + pointerTilt.x;
  const rotateY = activeAngle.y + pointerTilt.y;

  return (
    <div className="space-y-4">
      <div
        className="surface-gradient-deep relative isolate overflow-hidden rounded-[calc(var(--radius-xl)-4px)] border border-[var(--color-line)] p-4"
        onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = ((event.clientY - bounds.top) / bounds.height - 0.5) * -6;
          const y = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;

          setPointerTilt({ x, y });
        }}
        onPointerLeave={() => {
          setPointerTilt({ x: 0, y: 0 });
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,153,85,0.22),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(194,40,47,0.25),transparent_32%)]" />
        <div className="pointer-events-none absolute inset-4 rounded-[calc(var(--radius-xl)-8px)] border border-[color:var(--color-softLine)]" />
        <div className="pointer-events-none absolute inset-x-8 bottom-8 top-8 rounded-full border border-[var(--color-accentAlt)]/25 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
        <div className="relative z-10 flex min-h-[24rem] items-center justify-center [perspective:1600px]">
          <div
            className="relative aspect-[4/5] w-full max-w-[21rem] rounded-[var(--radius-lg)] border border-[color:var(--color-softLine)] shadow-[var(--shadow-elevated)] transition-transform duration-300 ease-[var(--motion-easeStandard)] [transform-style:preserve-3d]"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
            }}
          >
            <div
              className="absolute inset-0 rounded-[var(--radius-lg)] bg-cover bg-center"
              role="img"
              aria-label={posterAlt}
              style={{
                backgroundImage: `var(--color-imageScrimCard), url(${posterImage})`
              }}
            />
            <div className="absolute inset-3 rounded-[calc(var(--radius-lg)-8px)] border border-[color:var(--color-softLine)]" />
            <div className="badge-surface absolute -right-4 top-6 rounded-full border border-[var(--color-accentAlt)]/55 px-3 py-1 text-[0.65rem] uppercase tracking-[0.24em] text-[var(--color-accentAlt)] [transform:translateZ(72px)]">
              3D-ready shell
            </div>
            <div className="panel-overlay-strong absolute -left-6 bottom-12 rounded-[var(--radius-md)] border border-[color:var(--color-softLine)] px-4 py-3 shadow-[var(--shadow-card)] [transform:translateZ(88px)]">
              <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[var(--color-textMuted)]">
                Poster fallback
              </p>
              <p className="mt-1 font-heading text-lg text-[var(--color-text)]">
                Progressive enhancement
              </p>
            </div>
            <div className="panel-overlay-strong absolute bottom-5 right-4 rounded-[var(--radius-md)] border border-[color:var(--color-softLine)] px-4 py-3 [transform:translateZ(62px)]">
              <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[var(--color-textMuted)]">
                Ready for
              </p>
              <p className="mt-1 text-sm text-[var(--color-text)]">GLB viewer replacement</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {angleSteps.map((step, index) => (
          <button
            key={`${step.x}-${step.y}`}
            type="button"
            onClick={() => setAngleIndex(index)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              angleIndex === index
                ? "border-[var(--color-accentAlt)] bg-[var(--color-accentAltBg)] text-[var(--color-text)]"
                : "border-[var(--color-line)] text-[var(--color-textMuted)] hover:border-[var(--color-accent)]"
            }`}
            aria-label={`Show preview angle ${index + 1}`}
          >
            Angle {index + 1}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setAngleIndex(1);
            setPointerTilt({ x: 0, y: 0 });
          }}
          className="rounded-full border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-textMuted)] transition hover:border-[var(--color-accent)]"
        >
          Reset view
        </button>
      </div>
    </div>
  );
}
