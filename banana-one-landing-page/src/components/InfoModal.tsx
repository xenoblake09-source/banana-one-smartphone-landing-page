import { useEffect, useState, type FormEvent } from 'react';
import { BananaMark } from './brand/BananaLogo';
import { Modal } from './ui/Modal';

export type InfoTopic = 'story' | 'philosophy' | 'contact' | 'privacy' | 'terms';

const COPY: Record<InfoTopic, { title: string; body: string[] }> = {
  story: {
    title: 'Our story',
    body: [
      'BANANA began with a simple question: why does every phone look the same? We drew a curve, then built a brand around it.',
      'BANANA ONE is our first concept — a smartphone that is calm, bright and unmistakably its own.',
    ],
  },
  philosophy: {
    title: 'Design philosophy',
    body: [
      'Think differently. Start with a shape from nature, keep what is useful and remove the rest.',
      'The curve appears everywhere: the Sweep silhouette, the Crescent camera, the smile and the Peel Key.',
    ],
  },
  contact: { title: 'Say hello', body: ['Questions, ideas or favourite banana recipes — send us a note.'] },
  privacy: {
    title: 'Privacy',
    body: ['This concept site does not collect, store or send personal data. The forms and reservation flow are demonstrations that stay in your browser.'],
  },
  terms: {
    title: 'Terms',
    body: ['BANANA ONE is a fictional product. Nothing on this site is an offer for sale, and all specifications and prices are illustrative.'],
  },
};

export function InfoModal({ topic, onClose }: { topic: InfoTopic | null; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [last, setLast] = useState<InfoTopic>('story');

  useEffect(() => {
    if (topic) {
      setLast(topic);
      setSent(false);
    }
  }, [topic]);

  const content = COPY[topic ?? last];
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Modal open={topic !== null} onClose={onClose} label={content.title} className="max-w-lg">
      <div className="p-7 sm:p-10">
        <BananaMark className="h-12 w-12" />
        <h2 className="headline mt-5 text-4xl text-ink">{content.title}</h2>
        {content.body.map((p) => (
          <p key={p} className="mt-4 text-sm leading-relaxed text-graphite/70">
            {p}
          </p>
        ))}
        {(topic ?? last) === 'contact' &&
          (sent ? (
            <p role="status" className="mt-6 rounded-2xl bg-cream px-4 py-4 text-sm font-medium text-ink">
              Thanks! This is a demo form, so your message was not actually sent.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-3">
              <input required name="name" autoComplete="name" placeholder="Your name" aria-label="Your name" className="h-12 w-full rounded-2xl bg-silver/70 px-4 text-base outline-none focus:ring-2 focus:ring-banana" />
              <input required type="email" name="email" autoComplete="email" placeholder="Email" aria-label="Email" className="h-12 w-full rounded-2xl bg-silver/70 px-4 text-base outline-none focus:ring-2 focus:ring-banana" />
              <textarea required name="message" placeholder="Message" aria-label="Message" rows={4} className="w-full rounded-2xl bg-silver/70 p-4 text-base outline-none focus:ring-2 focus:ring-banana" />
              <button type="submit" className="h-12 w-full rounded-full bg-ink text-sm font-semibold text-white">
                Send message
              </button>
            </form>
          ))}
      </div>
    </Modal>
  );
}
