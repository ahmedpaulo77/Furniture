import { Link } from 'react-router-dom'
import { brand, fabrics, products, steps } from '../content/catalog'
import ProductArt from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import ThreadCanvas from '../components/ThreadCanvas'
import { rgba } from '../lib/color'
import { productPhoto } from '../lib/assets'

export default function Home() {
  const hero = products[0]
  const featured = products.filter((p) => p.featured)

  return (
    <div className="page">
      <section className="hero">
        <ThreadCanvas color="203, 183, 154" intensity={0.55} />

        <div className="hero-copy">
          <p className="kicker">
            <span className="kicker-dot" />
            ورشة {brand.name} — من {brand.since}
          </p>
          <h1>
            أثاث بيتعمل
            <br />
            على مقاسك،
            <br />
            <span className="accent">ومش على مقاس المخزن.</span>
          </h1>
          <p className="hero-lede">
            كل قطعة في {brand.name} بتتبني بعد ما نعرف الغرفة: العرض، الممر، ولون الحيطة. اختار الموديل
            والقماش، وشوف السعر قدامك — وبعدها نقعد نتكلم.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-dark" to="/collection">
              شوف المعرض
            </Link>
            <a className="btn btn-ghost" href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
              كلمنا على واتساب
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>من</dt>
              <dd>{brand.since}</dd>
            </div>
            <div>
              <dt>موديلات</dt>
              <dd>{products.length}</dd>
            </div>
            <div>
              <dt>التصنيع</dt>
              <dd>٣–٤ أسابيع</dd>
            </div>
            <div>
              <dt>الضمان</dt>
              <dd>٥ سنين</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual" style={{ background: rgba('#CBB79A', 0.18) }}>
          <div className="hero-visual-inner">
            <img className="hero-photo" src={productPhoto(hero.slug)} alt={`${hero.name} — ${hero.tagline}`} />
          </div>
          <div className="hero-tag">
            <span>{hero.name}</span>
            <span>{hero.tagline}</span>
          </div>
        </div>
      </section>

      <section className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((i) => (
            <div className="marquee-row" key={i}>
              <span>خشب موسكي مجفف</span>
              <span className="sep">/</span>
              <span>حشوة سوست منفصلة</span>
              <span className="sep">/</span>
              <span>قماش بيتحسّس</span>
              <span className="sep">/</span>
              <span>تفصيل بالسنتيمتر</span>
              <span className="sep">/</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">المعرض</span>
            <h2>مختارات من الورشة</h2>
          </div>
          <Link className="text-link" to="/collection">
            كل القطع ←
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="section split">
        <div className="split-copy">
          <span className="kicker">الورشة</span>
          <h2>شغل بيتبني مرة واحدة، وعشان يعيش سنين.</h2>
          <p>
            الهيكل خشب موسكي مجفف، والزوايا مربوطة مش ملزوقة. الحشوة سوست منفصلة مش إسفنج مضغوط — عشان
            المقعد يفضل بنفس الارتفاع بعد سنتين. وكل قطعة بتخرج بشهادة ضمان مكتوب فيها إيه اللي مغطى.
          </p>
          <ul className="split-list">
            <li>
              <span>٠١</span> قياس الغرفة قبل التصنيع، مش بعد.
            </li>
            <li>
              <span>٠٢</span> عينات قماش تلمسها قبل الدفع.
            </li>
            <li>
              <span>٠٣</span> تسليم وتركيب، وتغليف خشب لو خارج القاهرة.
            </li>
          </ul>
          <Link className="btn btn-dark" to="/about">
            اعرف أكتر عن الورشة
          </Link>
        </div>
        <div className="split-visual">
          <div className="split-frame">
            <ProductArt
              kind="corner"
              primaryHex="#8E8B86"
              secondaryHex="#2B2B2B"
              widthCm={300}
              seats={4}
            />
          </div>
          <div className="split-badge">
            <strong>١٢</strong>
            <span>نجّار ومساعد في الورشة</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">الأقمشة</span>
            <h2>القماش بيغيّر القطعة كلها</h2>
          </div>
          <Link className="text-link" to="/materials">
            كل الأقمشة ←
          </Link>
        </div>
        <div className="fabric-wall">
          {fabrics.map((fabric) => (
            <Link className="fabric-tile" key={fabric.id} to="/materials">
              <span className="fabric-block" style={{ background: fabric.hex }} />
              <strong>{fabric.label}</strong>
              <small>{fabric.note}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">الطريقة</span>
            <h2>من القياس للتسليم</h2>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.n}>
              <span className="step-n">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <h2>عندك غرفة محتاجة قرار؟</h2>
          <p>ابعتلنا مقاسات المكان أو صورة، وبنرد بترشيح موديل ومقاس وسعر — من غير زيارة.</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-light" href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
            واتساب {brand.phoneLabel}
          </a>
          <Link className="btn btn-outline-light" to="/collection">
            ابدأ من المعرض
          </Link>
        </div>
      </section>
    </div>
  )
}
