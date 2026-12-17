import { MapPin } from 'lucide-react';
import { IMAGES, CEREMONY_MAP } from '@/data/content';

export default function Ceremony() {
  return (
    <section id="ceremony" className="section section--champagne">
      <div className="section-head">
        <span className="label reveal">A Sacred Promise</span>
        <h2 className="heading-lg reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
          The Wedding Ceremony
        </h2>
      </div>
      <div className="event">
        <div className="ph event__photo reveal reveal--img">
          <img src={IMAGES.church} alt="Church nave lined with arches and decorated pews" loading="lazy" />
          <span className="event__frame" aria-hidden="true" />
        </div>
        <div className="event__body">
          <p className="event__sub reveal">You are warmly invited</p>
          <dl className="event__details reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
            <div className="event__row">
              <dt>Date</dt>
              <dd>Monday, 29 December 2026</dd>
            </div>
            <div className="event__row">
              <dt>Time</dt>
              <dd>4:00 PM</dd>
            </div>
            <div className="event__row">
              <dt>Venue</dt>
              <dd>
                St. Paul's Cathedral (CNI)
                <small>Civil Lines, Raipur (C.G.) 492001</small>
              </dd>
            </div>
          </dl>
          <a
            className="btn btn--solid reveal"
            style={{ '--d': '220ms' } as React.CSSProperties}
            href={CEREMONY_MAP}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin />
            View Ceremony Location
          </a>
        </div>
      </div>
    </section>
  );
}
