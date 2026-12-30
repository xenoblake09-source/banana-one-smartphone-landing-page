import { BananaMark } from './brand/BananaLogo';

const WORDS = ['Curved by nature', 'Think differently', 'BANANA ONE', 'The Crescent camera', 'Just a smile'];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {WORDS.map((w) => (
        <li key={w} className="flex items-center">
          <span className="headline whitespace-nowrap px-7 text-3xl uppercase text-ink sm:text-5xl">{w}</span>
          <BananaMark className="h-8 w-8 sm:h-11 sm:w-11" tone="mono" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div className="relative z-20 -my-6 overflow-hidden py-10">
      <div className="-rotate-2 scale-105 bg-banana py-4 text-ink shadow-[0_20px_50px_-20px_rgba(242,176,0,0.9)] sm:py-5">
        <div className="flex w-max animate-marquee">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  );
}
