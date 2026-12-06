import { Link } from 'react-router-dom'
import { brand, steps } from '../content/catalog'
import ProductArt from '../components/ProductArt'

export default function About() {
  return (
    <div className="page">
      <header className="page-head">
        <span className="kicker">الورشة</span>
        <h1>بدأنا بكنبة واحدة، وفي ورشة صغيرة.</h1>
        <p>
          في {brand.since} كان عندنا تلات موديلات ونجّار واحد. النهارده الورشة فيها ١٢ واحد، وبنعمل
          شغل لبيوت ومكاتب في القاهرة والإسكندرية والخليج. اللي ما اتغيّرش: بنقيس الغرفة قبل ما نقص
          الخشب.
        </p>
      </header>

      <div className="about-grid">
        <div className="about-visual">
          <ProductArt kind="chair" primaryHex="#4F6355" secondaryHex="#8A5B3B" widthCm={100} seats={1} />
        </div>
        <div className="about-facts">
          <div className="fact">
            <strong>١٢</strong>
            <span>نجّار ومساعد في الورشة</span>
          </div>
          <div className="fact">
            <strong>١٤٠+</strong>
            <span>قطعة خرجت من الورشة</span>
          </div>
          <div className="fact">
            <strong>٣–٤</strong>
            <span>أسابيع مدة التصنيع</span>
          </div>
          <div className="fact">
            <strong>٥</strong>
            <span>سنين ضمان على الهيكل</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">مبادئ الشغل</span>
            <h2>ثلاث حاجات مش بنتنازل عنها</h2>
          </div>
        </div>
        <div className="principles">
          <article>
            <span>٠١</span>
            <h3>القياس قبل التصميم</h3>
            <p>
              بنسأل عن الفاتحة والممر وارتفاع الشباك قبل ما نرشّح موديل. القطعة الحلوة في غرفة غلط
              بتبقى مشكلة كل يوم.
            </p>
          </article>
          <article>
            <span>٠٢</span>
            <h3>خامة تقدر تشوفها</h3>
            <p>
              مفيش «خامة زي الصورة». عينات قماش بتوصل قبل الدفع، وبنكتب نوع الخشب والحشوة في الفاتورة.
            </p>
          </article>
          <article>
            <span>٠٣</span>
            <h3>ضمان مكتوب</h3>
            <p>
              الضمان في ورقة: الهيكل والحشوة ٥ سنين، ميكانيزم كنبة السرير ٣ سنين، والقماش حسب نوعه —
              ومكتوب إيه اللي مش مغطى.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">الطريقة</span>
            <h2>إزاي بتتعمل القطعة</h2>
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
          <h2>تعالى الورشة، أو خلّينا نيجي نقيس.</h2>
          <p>{brand.address} · {brand.hours}</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-light" href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
            احجز زيارة
          </a>
          <Link className="btn btn-outline-light" to="/collection">
            شوف المعرض
          </Link>
        </div>
      </section>
    </div>
  )
}
