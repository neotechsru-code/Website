import { ArrowDown, MapPin } from 'lucide-react';
import { IMAGES, CEREMONY_MAP } from '@/data/content';
import Ornament from './Ornament';

export default function Hero() {
  const stagger = (i: number) => ({ '--d': `${i * 130}ms` } as React.CSSProperties);

  return (
    <section id="home" className="hero">
      <div className="hero__text">
        <p className="label label--gold reveal" style={stagger(0)}>
          The Beginning of Forever
        </p>
        <h1 className="hero__names reveal" style={stagger(1)}>
          Tripti
          <span className="hero__amp">&amp;</span>
          Amit
        </h1>
        <Ornament className="hero__ornament reveal" />
        <p className="lead hero__lead reveal" style={stagger(2)}>
          Two hearts, one promise, a lifetime of love.
        </p>
        <div className="hero__date reveal" style={stagger(3)}>
          <strong>29 December 2026</strong>
          <span className="label">Raipur · Chhattisgarh</span>
        </div>
        <a href="#invitation" className="btn reveal" style={stagger(4)}>
          Explore Our Wedding
          <ArrowDown />
        </a>
      </div>
      <div className="hero__photo">
        <div className="ph ph--caption reveal reveal--img" style={{ position: 'absolute', inset: 0 }}>
          <img
            src={IMAGES.hero}
            alt="A couple's hands gently held together with a white bouquet"
            loading="eager"
          />
        </div>
        <a
          href={CEREMONY_MAP}
          target="_blank"
          rel="noreferrer"
          className="label label--gold reveal"
          style={{
            position: 'absolute',
            bottom: '1.4rem',
            left: '1.4rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#FAF8F3',
          }}
        >
          <MapPin size={14} strokeWidth={1.5} /> Raipur, Chhattisgarh
        </a>
      </div>
    </section>
  );
}
