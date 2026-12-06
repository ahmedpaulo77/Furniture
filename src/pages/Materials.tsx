import { Link } from 'react-router-dom'
import { brand, fabrics, products } from '../content/catalog'

const finishes = [
  { name: 'بلوط طبيعي', hex: '#C39A6B', note: 'دهان مطفي · مقاوم للخدش الخفيف' },
  { name: 'جوز داكن', hex: '#6B4A34', note: 'زيت طبيعي · بيغمق مع الوقت' },
  { name: 'رخام', hex: '#E6E1D8', note: 'سطح ٢ سم · بيحتاج عناية بالمنظفات المعتدلة' },
]

export default function Materials() {
  return (
    <div className="page">
      <header className="page-head">
        <span className="kicker">الأقمشة والتشطيبات</span>
        <h1>القماش مش لون. القماش استخدام.</h1>
        <p>
          القماش اللي ينفع في بيت فيه أطفال مش هو اللي ينفع في صالة استقبال. كل خامة تحت ليها سعر
          مختلف، وعمر افتراضي مختلف، وطريقة عناية مختلفة — وعشان كده بنبعت عينات قبل ما تختار.
        </p>
      </header>

      <div className="fabric-grid">
        {fabrics.map((fabric) => (
          <article className="fabric-card" key={fabric.id}>
            <div className="fabric-swatch" style={{ background: fabric.hex }} />
            <div className="fabric-body">
              <h3>{fabric.label}</h3>
              <p>{fabric.note}</p>
              <div className="fabric-meta">
                <span>معامل السعر ×{fabric.multiplier.toFixed(2)}</span>
                <span>{fabric.multiplier > 1.4 ? 'خامة بريميوم' : 'خامة قياسية'}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">التشطيبات</span>
            <h2>خشب ورخام</h2>
          </div>
        </div>
        <div className="finish-row">
          {finishes.map((finish) => (
            <div className="finish-card" key={finish.name}>
              <span className="finish-color" style={{ background: finish.hex }} />
              <div>
                <strong>{finish.name}</strong>
                <small>{finish.note}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="samples-band">
        <div>
          <h2>عايز تلمس القماش؟</h2>
          <p>
            بنبعت عينات مجانًا داخل {brand.city}، وبقية المحافظات بتكلفة الشحن. العينات بتوصل قبل أي
            دفعة، عشان تختار وإنت شايف القماش في نور بيتك مش في نور المعرض.
          </p>
        </div>
        <a className="btn btn-dark" href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
          اطلب عينات
        </a>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">جرّبها</span>
            <h2>شوف القماش على القطعة</h2>
          </div>
          <Link className="text-link" to="/collection">
            المعرض ←
          </Link>
        </div>
        <p className="section-note">
          افتح أي قطعة من {products.length} قطع، وغيّر القماش — الشكل والسعر بيتغيّروا في نفس اللحظة.
        </p>
      </section>
    </div>
  )
}
