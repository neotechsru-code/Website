import { useEffect, useRef } from 'react';

type EnvelopeProps = {
  onReveal: () => void;
  onDone: () => void;
};

export default function Envelope({ onReveal, onDone }: EnvelopeProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    document.body.classList.add('is-locked');
    return () => document.body.classList.remove('is-locked');
  }, []);

  const open = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    const stage = stageRef.current;
    if (!stage) {
      document.body.classList.remove('is-locked');
      return onDone();
    }

    stage.classList.add('is-opening');
    window.setTimeout(onReveal, 2800);
    window.setTimeout(() => {
      stage.classList.add('is-gone');
      document.body.classList.remove('is-locked');
      onDone();
    }, 4100);
  };

  return (
    <div
      ref={stageRef}
      className="envelope-stage"
      role="button"
      tabIndex={0}
      aria-label="Open the wedding invitation"
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') open();
      }}
    >
      <div className="envelope">
        <div className="envelope__body" />
        <div className="envelope__card" aria-hidden="true">
          <p className="envelope-card__label">An Invitation to Celebrate Love</p>
          <p className="envelope-card__names">
            Tripti <span className="envelope-card__amp">&amp;</span> Amit
          </p>
          <p className="envelope-card__sub">29 · 12 · 2026</p>
        </div>
        <div className="envelope__pocket" />
        <div className="envelope__flap" />
        <div className="envelope__seal" aria-hidden="true">
          <span>T&amp;A</span>
        </div>
      </div>
      <p className="envelope-stage__hint">Tap to Open</p>
    </div>
  );
}
