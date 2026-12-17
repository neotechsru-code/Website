import { useState } from 'react';
import { GALLERY } from '@/data/content';
import Lightbox from './Lightbox';

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="section section--champagne">
      <div className="section-head">
        <span className="label reveal">Moments & Details</span>
        <h2 className="heading-lg reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
          The Wedding Gallery
        </h2>
      </div>
      <div className="gallery__grid">
        {GALLERY.map((img, i) => (
          <button
            key={img.src}
            className={`gallery__item reveal reveal--img ${img.tall ? 'gallery__item--tall' : ''} ${
              img.wide ? 'gallery__item--wide' : ''
            }`}
            style={{ '--d': `${(i % 4) * 90}ms` } as React.CSSProperties}
            onClick={() => setActive(i)}
            aria-label={`Open image: ${img.alt}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </section>
  );
}
