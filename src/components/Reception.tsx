import { MapPin } from 'lucide-react';
import { IMAGES, RECEPTION_MAP } from '@/data/content';

export default function Reception() {
  return (
    <section id="reception" className="section section--white">
      <div className="section-head">
        <span className="label reveal">Join Us for the Celebration</span>
        <h2 className="heading-lg reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
          Reception
        </h2>
      </div>
      <div className="event event--flip">
        <div className="ph event__photo reveal reveal--img">
          <img
            src={IMAGES.reception}
            alt="Outdoor reception with floral styling and warm ambient lighting"
            loading="lazy"
          />
          <span className="event__frame" aria-hidden="true" />
        </div>
        <div className="event__body">
          <p className="event__sub reveal">An evening of joy together</p>
          <dl className="event__details reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
            <div className="event__row">
              <dt>Date</dt>
              <dd>Monday, 29 December 2026</dd>
            </div>
            <div className="event__row">
              <dt>Venue</dt>
              <dd>
                Wow Farm, Mahavir Enclave
                <small>
                  Opp. Shivash School, Bhatagaon,
                  <br />
                  Dhatrenga Road, Kathadih, Raipur
                </small>
              </dd>
            </div>
          </dl>
          <a
            className="btn btn--solid reveal"
            style={{ '--d': '220ms' } as React.CSSProperties}
            href={RECEPTION_MAP}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
