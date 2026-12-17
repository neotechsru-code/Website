import { IMAGES } from '@/data/content';
import Ornament from './Ornament';

export default function Verse() {
  return (
    <section className="section" style={{ background: 'var(--champagne)' }}>
      <div className="verse">
        <Ornament className="verse__ornament reveal" />
        <p className="verse__text reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
          “And now these three remain: faith, hope and love.
          <br />
          But the greatest of these is love.”
        </p>
        <p className="verse__ref reveal" style={{ '--d': '240ms' } as React.CSSProperties}>
          1 Corinthians 13:13
        </p>
      </div>
    </section>
  );
}
