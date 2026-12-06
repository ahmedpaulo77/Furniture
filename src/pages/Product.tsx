import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { brand, products } from '../content/catalog'
import { defaultSelection, quoteOf } from '../lib/pricing'
import type { Selection } from '../lib/pricing'
import Configurator from '../components/Configurator'
import ProductArt from '../components/ProductArt'
import ProductCard from '../components/ProductCard'
import { rgbCsv } from '../lib/color'
import { productPhoto } from '../lib/assets'

export default function Product() {
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug) ?? products[0]

  const [view, setView] = useState<'photo' | 'plan'>('photo')
  const [sizeId, setSizeId] = useState(product.sizes[0].id)
  const [selection, setSelection] = useState<Selection>(() => defaultSelection(product))
  const [downPct, setDownPct] = useState(20)
  const [months, setMonths] = useState(12)

  useEffect(() => {
    setSizeId(product.sizes[0].id)
    setSelection(defaultSelection(product))
    setDownPct(20)
    setMonths(12)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [product])

  const quote = useMemo(
    () => quoteOf(product, sizeId, selection, downPct, months),
    [product, sizeId, selection, downPct, months],
  )

  useEffect(() => {
    document.documentElement.style.setProperty('--tint', rgbCsv(quote.primaryHex))
    return () => {
      document.documentElement.style.setProperty('--tint', '203, 183, 154')
    }
  }, [quote.primaryHex])

  function onPick(groupId: string, optionId: string) {
    setSelection((prev) => {
      const current = prev[groupId]
      if (Array.isArray(current)) {
        return {
          ...prev,
          [groupId]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        }
      }
      return { ...prev, [groupId]: optionId }
    })
  }

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3)

  return (
    <div className="page">
      <nav className="breadcrumb" aria-label="مسار">
        <Link to="/">الرئيسية</Link>
        <span>/</span>
        <Link to="/collection">المعرض</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-layout">
        <div className="product-visual">
          <div className="product-stage">
            <img
              className={`product-photo ${view === 'photo' ? 'is-active' : ''}`}
              src={productPhoto(product.slug)}
              alt={`${product.name} — ${product.tagline}`}
            />
            <div className={`product-plan ${view === 'plan' ? 'is-active' : ''}`}>
              <ProductArt
                kind={product.kind}
                primaryHex={quote.primaryHex}
                secondaryHex={quote.secondaryHex}
                widthCm={quote.size.widthCm}
                seats={quote.size.seats}
              />
            </div>
            <div className="stage-toggle" role="group" aria-label="طريقة العرض">
              <button
                type="button"
                className={view === 'photo' ? 'is-on' : ''}
                aria-pressed={view === 'photo'}
                onClick={() => setView('photo')}
              >
                الصورة
              </button>
              <button
                type="button"
                className={view === 'plan' ? 'is-on' : ''}
                aria-pressed={view === 'plan'}
                onClick={() => setView('plan')}
              >
                مخطط الأبعاد
              </button>
            </div>
          </div>
          <div className="product-visual-meta">
            <span>{product.tagline}</span>
            <span>
              {quote.size.widthCm} × {quote.size.depthCm} سم
            </span>
            <span>{brand.delivery}</span>
          </div>
          <p className="view-note">
            {view === 'photo'
              ? 'الصورة للقطعة بلون الكتان الطبيعي — اختار قماشك وشوف السعر بيتغير، والعينة بتوصلك قبل التنفيذ.'
              : 'المخطط بيتغيّر مع المقاس والقماش — الأبعاد بالسنتيمتر.'}
          </p>
        </div>

        <div className="product-info">
          <div className="product-title">
            <span className="kicker">{product.tagline}</span>
            <h1>{product.name}</h1>
            <p className="product-blurb">{product.blurb}</p>
          </div>

          <Configurator
            product={product}
            quote={quote}
            selection={selection}
            sizeId={sizeId}
            downPct={downPct}
            months={months}
            onSize={setSizeId}
            onPick={onPick}
            onDown={setDownPct}
            onMonths={setMonths}
          />
        </div>
      </div>

      <section className="product-story">
        <div>
          <span className="kicker">حكاية القطعة</span>
          <h2>{product.story ? `ليه ${product.name}؟` : 'تفاصيل التصنيع'}</h2>
          <p>{product.story || product.blurb}</p>
        </div>
        <dl className="spec-table">
          <div>
            <dt>الهيكل</dt>
            <dd>خشب موسكي مجفف + تقفيل زوايا</dd>
          </div>
          <div>
            <dt>الحشوة</dt>
            <dd>سوست منفصلة + إسفنج عالي الكثافة</dd>
          </div>
          <div>
            <dt>المقاسات</dt>
            <dd>{product.sizes.map((s) => `${s.widthCm}`).join(' / ')} سم</dd>
          </div>
          <div>
            <dt>الضمان</dt>
            <dd>{brand.warranty}</dd>
          </div>
          <div>
            <dt>التسليم</dt>
            <dd>{brand.delivery}</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">يكمّل الإطلالة</span>
            <h2>قطع تليق عليها</h2>
          </div>
          <Link className="text-link" to="/collection">
            كل القطع ←
          </Link>
        </div>
        <div className="product-grid">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
