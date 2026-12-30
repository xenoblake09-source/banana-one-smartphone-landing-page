import { useId, type Ref } from 'react';
import { FINISHES, type Finish } from '../../data/finishes';
import { BANANA_BODY, BANANA_STEM, BANANA_TIP } from '../brand/bananaPaths';
import { BACK_RADII, insetBody, PHONE_VIEWBOX } from './geometry';

/** The signature camera deck: a banana that hugs the sweeping corner. */
export const CRESCENT =
  'M40 268C18 228 16 162 28 110C44 50 90 22 150 21C196 20 244 27 276 36C289 40 288 59 274 63C262 66 250 66 238 68C196 76 156 89 129 117C103 145 95 188 81 236C73 263 70 278 56 279C48 280 43 275 40 268Z';

interface LensProps {
  cx: number;
  cy: number;
  r: number;
  id: string;
}

function Lens({ cx, cy, r, id }: LensProps) {
  const hx = cx - r * 0.24;
  const hy = cy - r * 0.27;
  return (
    <g>
      <circle cx={cx + 1} cy={cy + 3} r={r + 1} fill="#000" opacity=".55" />
      <circle cx={cx} cy={cy} r={r} fill={`url(#ring${id})`} />
      <circle cx={cx} cy={cy} r={r * 0.87} fill="#08090B" />
      <circle cx={cx} cy={cy} r={r * 0.73} fill="none" stroke="#343A46" strokeWidth={r * 0.045} />
      <circle cx={cx} cy={cy} r={r * 0.6} fill={`url(#glass${id})`} />
      <circle cx={cx} cy={cy} r={r * 0.34} fill="#04050A" />
      <circle cx={cx} cy={cy} r={r * 0.23} fill={`url(#core${id})`} />
      <ellipse cx={hx} cy={hy} rx={r * 0.17} ry={r * 0.09} fill="#fff" opacity=".9" transform={`rotate(-40 ${hx} ${hy})`} />
      <circle cx={cx + r * 0.22} cy={cy + r * 0.22} r={r * 0.055} fill="#A9BEFF" />
    </g>
  );
}

interface PhoneBackProps {
  finish: Finish;
  className?: string;
  viewBox?: string;
  svgRef?: Ref<SVGSVGElement>;
  label?: string;
}

export function PhoneBack({ finish, className, viewBox = PHONE_VIEWBOX, svgRef, label }: PhoneBackProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f = FINISHES[finish];
  const outer = insetBody(0, BACK_RADII);
  const glass = insetBody(7, BACK_RADII);
  const key = finish === 'gold' ? '#1B1C1F' : '#FFCF2E';

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label={label ?? `BANANA ONE rear view in ${f.name}`}
    >
      <defs>
        <linearGradient id={`frame${id}`} x1="0" y1="0" x2="1" y2="0.07">
          {[0, 0.05, 0.14, 0.5, 0.86, 0.95, 1].map((o, i) => (
            <stop key={o} offset={o} stopColor={f.frame[i]} />
          ))}
        </linearGradient>
        <linearGradient id={`back${id}`} x1="0" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor={f.glass[0]} />
          <stop offset=".5" stopColor={f.glass[1]} />
          <stop offset="1" stopColor={f.glass[2]} />
        </linearGradient>
        <linearGradient id={`sheen${id}`} x1="0" y1="0" x2="1" y2="0.55">
          <stop offset=".34" stopColor="#fff" stopOpacity="0" />
          <stop offset=".46" stopColor="#fff" stopOpacity={finish === 'midnight' ? 0.07 : 0.34} />
          <stop offset=".62" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`bloom${id}`} cx=".3" cy=".22" r=".7">
          <stop offset="0" stopColor="#fff" stopOpacity={finish === 'midnight' ? 0.12 : 0.5} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`ring${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={f.frame[2]} />
          <stop offset=".35" stopColor={f.frame[3]} />
          <stop offset=".62" stopColor={f.frame[5]} />
          <stop offset="1" stopColor={f.frame[4]} />
        </linearGradient>
        <linearGradient id={`deck${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A3E46" />
          <stop offset=".4" stopColor="#14161A" />
          <stop offset="1" stopColor="#050608" />
        </linearGradient>
        <radialGradient id={`glass${id}`} cx=".4" cy=".35" r=".75">
          <stop offset="0" stopColor="#4B5C99" />
          <stop offset=".45" stopColor="#1B2244" />
          <stop offset="1" stopColor="#05060A" />
        </radialGradient>
        <radialGradient id={`core${id}`} cx=".35" cy=".35" r=".8">
          <stop offset="0" stopColor="#8EA8FF" />
          <stop offset=".5" stopColor="#35478C" />
          <stop offset="1" stopColor="#0A0D1C" />
        </radialGradient>
        <radialGradient id={`flash${id}`} cx=".4" cy=".4" r=".7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#FFEFB0" />
          <stop offset="1" stopColor="#C9A23C" />
        </radialGradient>
        <clipPath id={`clip${id}`}>
          <path d={glass} />
        </clipPath>
        <filter id={`soft${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Side keys (mirrored from the front) */}
      <g>
        <rect x="355" y="150" width="9" height="40" rx="3.5" fill={key} />
        <rect x="355" y="214" width="9" height="60" rx="3.5" fill={`url(#ring${id})`} />
        <rect x="355" y="286" width="9" height="60" rx="3.5" fill={`url(#ring${id})`} />
        <rect x="-4" y="236" width="9" height="90" rx="3.5" fill={`url(#ring${id})`} />
      </g>

      {/* Titanium rail */}
      <path d={outer} fill={`url(#frame${id})`} />
      <path d={insetBody(2.4, BACK_RADII)} fill="none" stroke="#fff" strokeOpacity={finish === 'midnight' ? 0.22 : 0.85} strokeWidth="1.2" />
      {[112, 636].map((y) => (
        <g key={y} opacity=".55">
          <rect x="0.5" y={y} width="6.5" height="3" fill="#fff" />
          <rect x="353" y={y} width="6.5" height="3" fill="#fff" />
        </g>
      ))}

      {/* Back glass */}
      <path d={glass} fill={`url(#back${id})`} stroke="#000" strokeOpacity=".28" strokeWidth="1" />
      <g clipPath={`url(#clip${id})`}>
        <rect x="0" y="0" width="360" height="748" fill={`url(#bloom${id})`} />
        <rect x="0" y="0" width="360" height="748" fill={`url(#sheen${id})`} />
        {/* A single banana-curve crease flows from the camera to the base */}
        <path
          d="M286 70C322 250 290 520 92 748"
          fill="none"
          stroke="#fff"
          strokeOpacity={finish === 'midnight' ? 0.1 : 0.55}
          strokeWidth="1.3"
        />
        <path
          d="M288 70C324 250 292 520 94 748"
          fill="none"
          stroke="#000"
          strokeOpacity=".09"
          strokeWidth="1.3"
        />
      </g>

      {/* Crescent camera */}
      <path d={CRESCENT} transform="translate(5 10)" fill="#000" opacity={finish === 'midnight' ? 0.7 : 0.3} filter={`url(#soft${id})`} />
      <path d={CRESCENT} fill={`url(#ring${id})`} stroke={`url(#ring${id})`} strokeWidth="9" strokeLinejoin="round" />
      <path d={CRESCENT} fill={`url(#deck${id})`} stroke="#000" strokeOpacity=".6" strokeWidth="1.4" />
      <path
        d="M37 236C25 196 25 154 35 114C51 60 96 31 152 29C190 28 228 33 262 41"
        fill="none"
        stroke="#fff"
        strokeOpacity=".22"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* stem and tip */}
      <path d="M280 37L293 33C297 32 301 34 302 38L304 49C304.5 53 302 56.5 298 57.5L281 61C286 54 286 44 280 37Z" fill={`url(#ring${id})`} stroke="#000" strokeOpacity=".3" />
      <circle cx="55" cy="281" r="5" fill="#17181B" />

      <Lens cx={88} cy={86} r={34} id={id} />
      <Lens cx={172} cy={51} r={22} id={id} />
      <Lens cx={55} cy={172} r={24} id={id} />

      <circle cx="227" cy="48" r="10" fill="#000" />
      <circle cx="227" cy="48" r="7.5" fill={`url(#flash${id})`} />
      <circle cx="58" cy="230" r="5.5" fill="#000" stroke="#3A3F49" strokeWidth="1.2" />
      <circle cx="134" cy="92" r="3" fill="#000" stroke="#2C313A" />

      {/* Emblem */}
      <g transform="translate(153 425) scale(.56)">
        <g transform="translate(1.6 2)" fill="#fff" opacity={finish === 'midnight' ? 0.08 : 0.7}>
          <path d={BANANA_BODY} />
          <path d={BANANA_STEM} />
          <path d={BANANA_TIP} />
        </g>
        <g fill={f.mark}>
          <path d={BANANA_BODY} />
          <path d={BANANA_STEM} />
          <path d={BANANA_TIP} />
        </g>
      </g>
      <g transform="translate(142.5 684) scale(.62)" fill="none" stroke={f.mark} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 1V19H7.5C10.5 19 12.5 17 12.5 14.5S10.5 10 7.5 10H1M7 10C9.5 10 11.5 8 11.5 5.5S9.5 1 7 1H1" />
        <path d="M19 19L27 1L35 19M42 19V1L55 19V1M62 19L70 1L78 19M85 19V1L98 19V1M105 19L113 1L121 19" />
      </g>
    </svg>
  );
}
