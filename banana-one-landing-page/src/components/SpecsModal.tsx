import { Modal } from './ui/Modal';

const GROUPS: [string, [string, string][]][] = [
  [
    'Design',
    [
      ['Frame', 'Grade 5 titanium with chamfered edge'],
      ['Silhouette', 'The Sweep: two sweeping and two quiet corners'],
      ['Size', '162.8 × 76.5 × 7.4 mm'],
      ['Weight', '187 g'],
      ['Finishes', 'Banana Gold, Titanium Silver, Midnight Black, Arctic White'],
      ['Controls', 'Peel Key, volume keys, power key'],
      ['Protection', 'IP68 dust and water resistance'],
    ],
  ],
  [
    'Display',
    [
      ['Panel', '6.8-inch AMOLED'],
      ['Refresh', 'Adaptive up to 120Hz'],
      ['Range', 'HDR-ready, adaptive brightness'],
      ['Front camera', 'Crescent “smile” cut-out'],
    ],
  ],
  [
    'Camera',
    [
      ['Main', '50MP'],
      ['Additional', 'Ultra-wide and dedicated low-light lenses'],
      ['Features', 'Night mode, intelligent image processing, portrait'],
    ],
  ],
  [
    'Performance',
    [
      ['Processor', 'BANANA B1, 3 nm concept'],
      ['Cores', '8 CPU, 6 graphics'],
      ['Memory', '16 GB'],
      ['Storage', '256 GB, 512 GB or 1 TB'],
      ['Cooling', 'Vapour layer into the titanium rail'],
    ],
  ],
  [
    'Battery & software',
    [
      ['Battery', 'All-day concept'],
      ['Charging', 'Fast and magnetic wireless concepts'],
      ['Software', 'BANANA OS'],
    ],
  ],
];

export function SpecsModal({ open, onClose, onBuy }: { open: boolean; onClose: () => void; onBuy: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="BANANA ONE technical specifications" className="max-w-2xl">
      <div className="p-6 sm:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ripe">Tech specs</p>
        <h2 className="headline mt-2 text-4xl text-ink">BANANA ONE</h2>
        <p className="mt-3 rounded-2xl bg-cream px-4 py-3 text-xs leading-relaxed text-graphite/75">
          BANANA ONE is a fictional concept. Every specification below is illustrative and has not been tested or verified.
        </p>

        {GROUPS.map(([group, rows]) => (
          <section key={group} className="mt-8">
            <h3 className="headline text-xl text-ink">{group}</h3>
            <dl className="mt-3 divide-y divide-silver border-y border-silver">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 text-sm sm:grid-cols-[10rem_1fr]">
                  <dt className="text-graphite/50">{k}</dt>
                  <dd className="font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <button type="button" onClick={onBuy} className="mt-8 h-12 w-full rounded-full bg-banana text-sm font-bold text-ink">
          Make it yours
        </button>
      </div>
    </Modal>
  );
}
