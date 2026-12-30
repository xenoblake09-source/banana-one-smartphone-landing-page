import { useId, type CSSProperties, type ReactNode } from 'react';
import wallpaper from '../../assets/wallpaper.webp';
import { FINISHES, type Finish } from '../../data/finishes';
import { FRONT_RADII, insetBody, PHONE_VIEWBOX } from './geometry';

const SCREEN_INSET = 11;

const screenMask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='11 11 338 726' preserveAspectRatio='none'><path d='${insetBody(
    SCREEN_INSET,
    FRONT_RADII,
  )}'/></svg>`,
)}")`;

/** Position of the screen inside the shared viewBox, as percentages. */
export const SCREEN_BOX: CSSProperties = {
  position: 'absolute',
  left: `${((SCREEN_INSET + 8) / 376) * 100}%`,
  top: `${((SCREEN_INSET + 4) / 756) * 100}%`,
  width: `${(338 / 376) * 100}%`,
  height: `${(726 / 756) * 100}%`,
};

export function Wallpaper({ className = '' }: { className?: string }) {
  return (
    <img
      src={wallpaper}
      alt=""
      draggable={false}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}

interface PhoneFrontProps {
  finish: Finish;
  /** Screen content. Sizes inside can use cqw units relative to the phone width. */
  children?: ReactNode;
  className?: string;
  label?: string;
  /** Renders only the frame, so whatever sits behind shows through the screen. */
  seeThrough?: boolean;
}

export function PhoneFront({ finish, children, className = '', label, seeThrough = false }: PhoneFrontProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f = FINISHES[finish];
  const key = finish === 'gold' ? '#1B1C1F' : '#FFCF2E';

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ aspectRatio: '376 / 756', containerType: 'inline-size' }}
      aria-label={label}
      role={label ? 'group' : undefined}
    >
      <svg viewBox={PHONE_VIEWBOX} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`frame${id}`} x1="0" y1="0" x2="1" y2="0.07">
            {[0, 0.05, 0.14, 0.5, 0.86, 0.95, 1].map((o, i) => (
              <stop key={o} offset={o} stopColor={f.frame[i]} />
            ))}
          </linearGradient>
          <linearGradient id={`key${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={f.frame[2]} />
            <stop offset=".5" stopColor={f.frame[3]} />
            <stop offset="1" stopColor={f.frame[5]} />
          </linearGradient>
        </defs>
        <rect x="-4" y="150" width="9" height="40" rx="3.5" fill={key} />
        <rect x="-4" y="214" width="9" height="60" rx="3.5" fill={`url(#key${id})`} />
        <rect x="-4" y="286" width="9" height="60" rx="3.5" fill={`url(#key${id})`} />
        <rect x="355" y="236" width="9" height="90" rx="3.5" fill={`url(#key${id})`} />
        <path d={insetBody(0, FRONT_RADII) + (seeThrough ? insetBody(SCREEN_INSET, FRONT_RADII) : '')} fillRule="evenodd" fill={`url(#frame${id})`} />
        <path d={insetBody(2.4, FRONT_RADII)} fill="none" stroke="#fff" strokeOpacity={finish === 'midnight' ? 0.22 : 0.85} strokeWidth="1.2" />
        <path d={insetBody(5, FRONT_RADII) + (seeThrough ? insetBody(SCREEN_INSET, FRONT_RADII) : '')} fillRule="evenodd" fill="#050506" />
      </svg>

      {!seeThrough && (
        <div
          className="overflow-hidden bg-black"
          style={{ ...SCREEN_BOX, WebkitMaskImage: screenMask, maskImage: screenMask, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}
        >
          {children ?? <Wallpaper />}
        </div>
      )}

      <svg viewBox={PHONE_VIEWBOX} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`glare${id}`} x1="0" y1="0" x2="1" y2="0.5">
            <stop offset=".3" stopColor="#fff" stopOpacity="0" />
            <stop offset=".44" stopColor="#fff" stopOpacity=".09" />
            <stop offset=".62" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={insetBody(SCREEN_INSET, FRONT_RADII)} fill={`url(#glare${id})`} />
        {/* The "smile": a crescent front camera, instead of a notch or pill */}
        <path d="M154 25C165 37 195 37 206 25C203 46 157 46 154 25Z" fill="#030304" stroke="#fff" strokeOpacity=".16" strokeWidth=".8" />
        <circle cx="180" cy="36.6" r="3.4" fill="#121A33" />
        <circle cx="178.9" cy="35.6" r="1.1" fill="#8EA8FF" />
      </svg>
    </div>
  );
}
