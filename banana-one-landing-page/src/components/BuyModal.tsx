import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Plug, ShieldCheck } from 'lucide-react';
import { FINISH_ORDER, FINISHES, type Finish } from '../data/finishes';
import { cn } from '../utils/cn';
import { PhoneBack } from './phone/PhoneBack';
import { Modal } from './ui/Modal';

const STORAGE = [
  { id: '256 GB', price: 999 },
  { id: '512 GB', price: 1149 },
  { id: '1 TB', price: 1349 },
];

const EXTRAS = [
  { id: 'care', icon: ShieldCheck, label: 'BANANA Care', text: 'Two years of concept cover', price: 129 },
  { id: 'charger', icon: Plug, label: 'Crescent Charger', text: 'A curved magnetic stand', price: 59 },
];

function celebrate() {
  const banana = confetti.shapeFromText({ text: '🍌', scalar: 2.4 });
  const base = { origin: { y: 0.65 }, disableForReducedMotion: true, zIndex: 120 };
  confetti({ ...base, particleCount: 40, spread: 90, startVelocity: 42, shapes: [banana], scalar: 2.4 });
  confetti({ ...base, particleCount: 90, spread: 75, colors: ['#ffd23f', '#f2b000', '#c8cdd2', '#6c8fff'] });
}

interface BuyModalProps {
  open: boolean;
  onClose: () => void;
  finish: Finish;
  onFinish: (f: Finish) => void;
}

export function BuyModal({ open, onClose, finish, onFinish }: BuyModalProps) {
  const [storage, setStorage] = useState(STORAGE[0].id);
  const [extras, setExtras] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const f = FINISHES[finish];
  const total = STORAGE.find((s) => s.id === storage)!.price + EXTRAS.filter((e) => extras.includes(e.id)).reduce((sum, e) => sum + e.price, 0);

  useEffect(() => {
    if (open) setDone(false);
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} label="Buy BANANA ONE" className="max-w-4xl">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex min-h-64 items-center justify-center overflow-hidden p-6 lg:min-h-full" style={{ background: f.stage }}>
          <div className="product-shadow">
            <PhoneBack finish={finish} className="h-60 w-auto sm:h-80 lg:h-[27rem]" />
          </div>
          <p className={cn('absolute bottom-4 left-0 right-0 text-center text-xs font-semibold', f.onStage === 'light' ? 'text-white' : 'text-ink')}>
            {f.name} · {storage}
          </p>
        </div>

        {done ? (
          <div className="flex flex-col items-center justify-center p-8 text-center sm:p-12">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-banana">
              <Check className="h-8 w-8 text-ink" />
            </span>
            <h3 className="headline mt-6 text-4xl text-ink">
              Excellent <span className="accent text-ripe">taste.</span>
            </h3>
            <p className="mt-3 max-w-sm text-sm text-graphite/65">
              Your demo reservation for a {f.name} BANANA ONE ({storage}) is noted on this screen only. Nothing was ordered and no payment was taken.
            </p>
            <button type="button" onClick={onClose} className="mt-8 h-12 rounded-full bg-ink px-8 text-sm font-semibold text-white">
              Keep exploring
            </button>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <h2 className="headline text-3xl text-ink sm:text-4xl">Make it yours.</h2>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-graphite/50">Finish</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {FINISH_ORDER.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onFinish(id)}
                  aria-label={FINISHES[id].name}
                  aria-pressed={finish === id}
                  className={cn('grid h-12 w-12 place-items-center rounded-full border-2', finish === id ? 'border-ink' : 'border-transparent')}
                >
                  <span className="h-9 w-9 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]" style={{ background: FINISHES[id].swatch }} />
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-graphite/50">Storage</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {STORAGE.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStorage(s.id)}
                  aria-pressed={storage === s.id}
                  className={cn('rounded-2xl border p-3 text-left transition-colors', storage === s.id ? 'border-ink ring-1 ring-ink' : 'border-silver hover:border-titanium')}
                >
                  <span className="block text-sm font-bold text-ink">{s.id}</span>
                  <span className="block text-xs text-graphite/55">${s.price}</span>
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-graphite/50">Add-ons</p>
            <div className="mt-3 space-y-2">
              {EXTRAS.map((e) => {
                const on = extras.includes(e.id);
                return (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setExtras((x) => (on ? x.filter((i) => i !== e.id) : [...x, e.id]))}
                    aria-pressed={on}
                    className={cn('flex w-full items-center gap-3 rounded-2xl border p-3 text-left', on ? 'border-ink ring-1 ring-ink' : 'border-silver')}
                  >
                    <span className={cn('grid h-10 w-10 place-items-center rounded-full', on ? 'bg-banana' : 'bg-silver')}>
                      {on ? <Check className="h-4 w-4 text-ink" /> : <e.icon className="h-4 w-4 text-ink" />}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-ink">{e.label}</span>
                      <span className="block text-xs text-graphite/55">{e.text}</span>
                    </span>
                    <span className="text-sm font-semibold text-ink">+${e.price}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-silver pt-5">
              <div>
                <p className="headline text-3xl text-ink" aria-live="polite">
                  ${total.toLocaleString('en-US')}
                </p>
                <p className="text-[11px] text-graphite/50">Concept pricing</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDone(true);
                  celebrate();
                }}
                className="h-12 rounded-full bg-banana px-7 text-sm font-bold text-ink transition-transform hover:scale-105"
              >
                Reserve (demo)
              </button>
            </div>
            <p className="mt-3 text-[11px] text-graphite/45">This is a design concept. No payment is collected and nothing ships.</p>
          </div>
        )}
      </div>
    </Modal>
  );
}
