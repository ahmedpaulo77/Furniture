import { useMemo, useState } from 'react'
import { categories, products } from '../content/catalog'
import ProductCard from '../components/ProductCard'

export default function Collection() {
  const [active, setActive] = useState('all')

  const list = useMemo(
    () => (active === 'all' ? products : products.filter((p) => p.category === active)),
    [active],
  )

  return (
    <div className="page">
      <header className="page-head">
        <span className="kicker">المعرض</span>
        <h1>ست قطع، ومقاسات مفتوحة.</h1>
        <p>
          كل موديل بيتبني بأكتر من مقاس، وأكتر من قماش. اضغط على القطعة تشوف المقاسات والسعر والتقسيط.
        </p>
      </header>

      <div className="filters" role="tablist" aria-label="تصفية">
        <button
          className={`filter ${active === 'all' ? 'is-active' : ''}`}
          onClick={() => setActive('all')}
          role="tab"
          aria-selected={active === 'all'}
        >
          كل القطع
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            className={`filter ${active === category.id ? 'is-active' : ''}`}
            onClick={() => setActive(category.id)}
            role="tab"
            aria-selected={active === category.id}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="product-grid product-grid-wide">
        {list.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      <section className="note-band">
        <h3>مش لاقي المقاس اللي محتاجه؟</h3>
        <p>
          بنعمل تفصيل بالسنتيمتر لأي موديل في المعرض. ابعتلنا العرض والعمق المطلوبين، وبنرد بسعر
          ومدة تنفيذ في نفس اليوم.
        </p>
        <a className="btn btn-dark" href="https://wa.me/201000000000" target="_blank" rel="noreferrer">
          اطلب تفصيل خاص
        </a>
      </section>
    </div>
  )
}
