import { IMAGES } from '@/data/content';
import Ornament from './Ornament';

export default function Closing() {
  return (
    <section className="section section--champagne">
      <div className="closing">
        <div className="ph closing__floral reveal reveal--img">
          <img src={IMAGES.closingFlorals} alt="A delicate bridal bouquet resting by a bright window" loading="lazy" />
        </div>
        <Ornament className="verse__ornament reveal" />
        <h2 className="heading-lg reveal" style={{ '--d': '100ms' } as React.CSSProperties}>
          We Would Love to Celebrate With You
        </h2>
        <p className="lead reveal" style={{ '--d': '200ms' } as React.CSSProperties}>
          With love and blessings,
          <br />
          Families of Tripti &amp; Amit
        </p>
        <p className="closing__names reveal" style={{ '--d': '280ms' } as React.CSSProperties}>
          Tripti <em>&amp;</em> Amit
        </p>
        <p className="closing__date reveal" style={{ '--d': '360ms' } as React.CSSProperties}>
          29 December 2026
        </p>
      </div>
    </section>
  );
}
