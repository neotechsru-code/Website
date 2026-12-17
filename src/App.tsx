import { useState } from 'react';
import Envelope from '@/components/Envelope';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Family from '@/components/Family';
import Ceremony from '@/components/Ceremony';
import Reception from '@/components/Reception';
import Gallery from '@/components/Gallery';
import Verse from '@/components/Verse';
import Dinner from '@/components/Dinner';
import Closing from '@/components/Closing';
import { useReveal } from '@/hooks/useReveal';
import '@/styles/base.css';
import '@/styles/sections.css';
import '@/styles/animations.css';

type Phase = 'envelope' | 'transitioning' | 'site';

export default function App() {
  const [phase, setPhase] = useState<Phase>('envelope');
  const showSite = phase !== 'envelope';

  useReveal(showSite);

  return (
    <>
      <Envelope
        onReveal={() => setPhase('transitioning')}
        onDone={() => setPhase('site')}
      />
      {showSite && (
        <main
          style={{
            opacity: phase === 'site' ? 1 : 0,
            transition: 'opacity 1s cubic-bezier(0.45, 0, 0.15, 1)',
          }}
          aria-hidden={phase !== 'site'}
        >
          <Navigation />
          <Hero />
          <Family />
          <Ceremony />
          <Verse />
          <Reception />
          <Gallery />
          <Dinner />
          <Closing />
          <footer className="footer">Tripti &amp; Amit · 29 December 2026 · Raipur</footer>
        </main>
      )}
    </>
  );
}
