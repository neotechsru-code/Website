import { IMAGES } from '@/data/content';
import Ornament from './Ornament';

function FamilyColumn({
  role,
  name,
  parents,
  city,
  delay,
}: {
  role: string;
  name: string;
  parents: string[];
  city: string;
  delay: number;
}) {
  return (
    <div className="family__col">
      <div className="ph family__photo reveal reveal--img" style={{ '--d': `${delay}ms` } as React.CSSProperties}>
        <img src={IMAGES.floralEditorial} alt="" loading="lazy" />
      </div>
      <p className="family__role reveal" style={{ '--d': `${delay + 100}ms` } as React.CSSProperties}>
        {role}
      </p>
      <h3 className="family__name reveal" style={{ '--d': `${delay + 180}ms` } as React.CSSProperties}>
        {name}
      </h3>
      <p className="family__parents reveal" style={{ '--d': `${delay + 260}ms` } as React.CSSProperties}>
        {parents.map((line) => (
          <span key={line} style={{ display: 'block' }}>
            {line}
          </span>
        ))}
      </p>
      <p className="family__city reveal" style={{ '--d': `${delay + 340}ms` } as React.CSSProperties}>
        {city}
      </p>
    </div>
  );
}

export default function Family() {
  return (
    <section id="invitation" className="section section--white">
      <div className="section-head">
        <span className="label reveal">With the Blessings of Our Families</span>
        <h2 className="heading-lg reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
          Two Families, One Beautiful Beginning
        </h2>
      </div>
      <div className="family__grid">
        <FamilyColumn
          role="The Bride"
          name="Tripti"
          parents={['Daughter of Lt. Samson Malaki', '& Mrs. Anukampa Malaki']}
          city="Raipur (C.G.)"
          delay={0}
        />
        <div className="family__divider reveal" aria-hidden="true">
          <Ornament className="hero__ornament" />
        </div>
        <FamilyColumn
          role="The Groom"
          name="Amit"
          parents={['Son of Mrs. & Mr. Saroj', '& Edward Singh']}
          city="Alirajpur (M.P.)"
          delay={150}
        />
      </div>
    </section>
  );
}
