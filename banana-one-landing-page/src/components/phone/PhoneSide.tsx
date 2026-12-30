import { useId } from 'react';
import { FINISHES, type Finish } from '../../data/finishes';

/** Side profile, shown lying horizontally: camera deck on top, screen underneath. */
export function PhoneSide({ finish, className }: { finish: Finish; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f = FINISHES[finish];
  const key = finish === 'gold' ? '#1B1C1F' : '#FFCF2E';
  const body =
    'M34 40H762C778 40 786 48 786 57S778 74 762 74H34C22 74 14 66 14 57S22 40 34 40Z';

  return (
    <svg viewBox="0 0 800 96" className={className} role="img" aria-label={`BANANA ONE side profile in ${f.name}`}>
      <defs>
        <linearGradient id={`rail${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={f.frame[1]} />
          <stop offset=".1" stopColor={f.frame[2]} />
          <stop offset=".36" stopColor={f.frame[3]} />
          <stop offset=".64" stopColor={f.frame[5]} />
          <stop offset=".86" stopColor={f.frame[4]} />
          <stop offset="1" stopColor={f.frame[1]} />
        </linearGradient>
        <linearGradient id={`btn${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={f.frame[0]} />
          <stop offset=".5" stopColor={f.frame[3]} />
          <stop offset="1" stopColor={f.frame[5]} />
        </linearGradient>
      </defs>

      {/* crescent camera deck, seen from the edge */}
      <path d="M46 41C62 41 60 27 80 26H190C214 27 216 41 232 41Z" fill="#0D0E11" />
      <path d="M62 30C68 26 73 26 80 26H190C200 26.4 206 29 211 33" fill="none" stroke={f.frame[3]} strokeWidth="2.4" />
      <rect x="82" y="22" width="40" height="5" rx="2.5" fill={`url(#btn${id})`} />
      <rect x="140" y="23" width="28" height="4" rx="2" fill={`url(#btn${id})`} />

      <path d={body} fill={`url(#rail${id})`} />
      <path d="M30 40.6H766" stroke={f.glass[1]} strokeWidth="2.4" />
      <path d="M30 73.2H766" stroke="#0A0B0D" strokeWidth="2.4" />
      <path d="M26 46H774" stroke="#fff" strokeOpacity={finish === 'midnight' ? 0.18 : 0.8} strokeWidth="1" />

      {[126, 664].map((x) => (
        <rect key={x} x={x} y="41.5" width="3" height="31" fill="#fff" opacity=".4" />
      ))}

      <rect x="180" y="51" width="48" height="13" rx="6.5" fill={key} stroke="#000" strokeOpacity=".25" />
      <rect x="252" y="51" width="68" height="13" rx="6.5" fill={`url(#btn${id})`} stroke="#000" strokeOpacity=".3" />
      <rect x="330" y="51" width="68" height="13" rx="6.5" fill={`url(#btn${id})`} stroke="#000" strokeOpacity=".3" />
    </svg>
  );
}
