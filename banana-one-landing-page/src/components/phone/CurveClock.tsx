/** BANANA OS signature clock: stacked, left-aligned, the minutes in banana yellow. */
export function CurveClock() {
  return (
    <>
      {/* shade keeps the digits legible on bright wallpaper */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_65%_at_0%_20%,rgba(0,0,0,0.82),rgba(0,0,0,0.35)_55%,transparent_75%)]" />
      <div className="absolute left-[9cqw] top-[17cqw] text-white [text-shadow:0_1cqw_4cqw_rgba(0,0,0,0.55)]">
        <p className="font-serif text-[7cqw] italic text-white/90">Tuesday, 14</p>
        <p className="mt-[1cqw] font-display text-[37cqw] font-semibold leading-[0.82] tracking-[-0.05em]">10</p>
        <p className="font-display text-[37cqw] font-light leading-[0.82] tracking-[-0.05em] text-banana">24</p>
      </div>
    </>
  );
}
