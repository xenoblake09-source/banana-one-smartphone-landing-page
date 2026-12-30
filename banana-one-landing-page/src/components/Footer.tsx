import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AtSign, Globe, MessageCircle, Rss } from 'lucide-react';
import { scrollToSection } from '../lib/scroll';
import { BananaMark, Wordmark } from './brand/BananaLogo';
import type { InfoTopic } from './InfoModal';

const SOCIAL = [
  { icon: AtSign, label: 'Threads of BANANA' },
  { icon: Globe, label: 'Community' },
  { icon: MessageCircle, label: 'Chat' },
  { icon: Rss, label: 'Newsroom feed' },
];

interface FooterProps {
  onBuy: () => void;
  onSpecs: () => void;
  onInfo: (topic: InfoTopic) => void;
}

export function Footer({ onBuy, onSpecs, onInfo }: FooterProps) {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const columns: { title: string; links: { label: string; run: () => void }[] }[] = [
    {
      title: 'Product',
      links: [
        { label: 'Overview', run: () => scrollToSection('overview') },
        { label: 'Design', run: () => scrollToSection('design') },
        { label: 'Camera', run: () => scrollToSection('camera') },
        { label: 'Performance', run: () => scrollToSection('performance') },
        { label: 'Tech specs', run: onSpecs },
        { label: 'Buy', run: onBuy },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Our story', run: () => onInfo('story') },
        { label: 'Design philosophy', run: () => onInfo('philosophy') },
        { label: 'Gallery', run: () => scrollToSection('gallery') },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Contact us', run: () => onInfo('contact') },
        { label: 'Privacy', run: () => onInfo('privacy') },
        { label: 'Terms', run: () => onInfo('terms') },
      ],
    },
  ];

  return (
    <footer data-dark className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-3">
              <BananaMark className="h-10 w-10" stem="#8B7A45" />
              <Wordmark className="h-4" />
            </div>
            <p className="accent mt-5 text-3xl text-banana">Think differently.</p>
            <p className="mt-3 max-w-xs text-sm text-titanium/60">BANANA ONE. Beautifully designed. Brilliantly engineered.</p>
            <div className="mt-6 flex gap-2">
              {SOCIAL.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setToast(`${s.label} is coming soon.`)}
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/8 text-titanium transition-colors hover:bg-banana hover:text-ink"
                >
                  <s.icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-titanium/50">{c.title}</p>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <button type="button" onClick={l.run} className="text-sm text-white/80 transition-colors hover:text-banana">
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Wordmark className="mt-20 block h-auto w-full text-banana" />

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 py-8 text-xs text-titanium/45 sm:flex-row sm:items-start sm:justify-between">
          <p>© {new Date().getFullYear()} BANANA. All rights reserved.</p>
          <p className="max-w-xl sm:text-right">
            BANANA and BANANA ONE are fictional and created as a design concept. Specifications, pricing and features are illustrative. Sample photography from Pexels.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 whitespace-nowrap rounded-full bg-banana px-5 py-3 text-sm font-semibold text-ink shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
