import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Battery } from './components/Battery';
import { BuyModal } from './components/BuyModal';
import { CameraSection } from './components/Camera';
import { Design } from './components/Design';
import { Display } from './components/Display';
import { FinalExperience } from './components/FinalExperience';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { InfoModal, type InfoTopic } from './components/InfoModal';
import { InsideTheCurve } from './components/InsideTheCurve';
import { Intro } from './components/Intro';
import { Introduction } from './components/Introduction';
import { Marquee } from './components/Marquee';
import { Navbar } from './components/Navbar';
import { Performance } from './components/Performance';
import { Software } from './components/Software';
import { SpecsModal } from './components/SpecsModal';
import type { Finish } from './data/finishes';
import { prefersReducedMotion, ScrollTrigger } from './lib/motion';
import { startSmoothScroll } from './lib/scroll';

export default function App() {
  const [finish, setFinish] = useState<Finish>('gold');
  const [buyOpen, setBuyOpen] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [info, setInfo] = useState<InfoTopic | null>(null);
  const [showIntro] = useState(() => !prefersReducedMotion());
  const [revealed, setRevealed] = useState(!showIntro);

  useEffect(() => startSmoothScroll(), []);

  useEffect(() => {
    // Recalculate trigger positions once web fonts have settled the layout.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  const openBuy = () => {
    setSpecsOpen(false);
    setBuyOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {showIntro && <Intro onReveal={() => setRevealed(true)} />}
      <Navbar onBuy={openBuy} onSpecs={() => setSpecsOpen(true)} />

      <main>
        <Hero ready={revealed} finish={finish} onFinish={setFinish} onBuy={openBuy} />
        <Marquee />
        <Introduction />
        <Design finish={finish} onFinish={setFinish} />
        <Display />
        <CameraSection />
        <Performance />
        <InsideTheCurve />
        <Battery />
        <Software finish={finish} />
        <Gallery />
        <FinalExperience onBuy={openBuy} onSpecs={() => setSpecsOpen(true)} />
      </main>
      <Footer onBuy={openBuy} onSpecs={() => setSpecsOpen(true)} onInfo={setInfo} />

      <BuyModal open={buyOpen} onClose={() => setBuyOpen(false)} finish={finish} onFinish={setFinish} />
      <SpecsModal open={specsOpen} onClose={() => setSpecsOpen(false)} onBuy={openBuy} />
      <InfoModal topic={info} onClose={() => setInfo(null)} />
    </MotionConfig>
  );
}
