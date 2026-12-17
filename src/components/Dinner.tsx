import { IMAGES } from '@/data/content';
import Ornament from './Ornament';

export default function Dinner() {
  return (
    <section className="section section--white">
      <div className="event">
        <div className="ph event__photo reveal reveal--img">
          <img
            src={IMAGES.candlelight}
            alt="Candlelit tables dressed in ivory with soft floral centrepieces"
            loading="lazy"
          />
          <span className="event__frame" aria-hidden="true" />
        </div>
        <div className="event__body">
          <span className="label reveal">The Evening Continues</span>
          <h2 className="heading-lg reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
            Dinner &amp; Celebration
          </h2>
          <p className="lead reveal" style={{ '--d': '200ms' } as React.CSSProperties}>
            An intimate evening of candlelight, fine food and warm company, as we gather to toast the
            newlyweds and begin a lifetime of shared memories.
          </p>
          <p
            className="reveal"
            style={{ '--d': '280ms', fontFamily: 'var(--script)', fontSize: '1.5rem', color: 'var(--gold)' } as React.CSSProperties}
          >
            With love and blessings,
          </p>
          <p
            className="label reveal"
            style={{ '--d': '340ms', color: 'var(--charcoal)' } as React.CSSProperties}
          >
            Families of Tripti &amp; Amit
          </p>
        </div>
      </div>
    </section>
  );
}
