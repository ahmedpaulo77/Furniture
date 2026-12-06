import { Link } from 'react-router-dom'
import type { Product } from '../content/catalog'
import { egp } from '../lib/format'
import { productPhoto } from '../lib/assets'

export default function ProductCard({ product }: { product: Product }) {
  const from = product.base + product.ratePerMeter * (product.sizes[0].widthCm / 100)
  const primary = product.groups.find((g) => g.kind === 'fabric')?.options[0]?.hex ??
    product.groups.find((g) => g.kind === 'choice')?.options[0]?.hex ??
    '#CBB79A'

  return (
    <Link className="product-card" to={`/product/${product.slug}`}>
      <div className="card-stage" style={{ background: `linear-gradient(180deg, ${hexSoft(primary, 0.16)}, rgba(255,255,255,0))` }}>
        <img className="card-photo" src={productPhoto(product.slug)} alt={product.name} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-top">
          <h3>{product.name}</h3>
          <span className="card-price">من {egp(Math.round(from / 50) * 50)}</span>
        </div>
        <p>{product.blurb}</p>
        <span className="card-cta">خصّص القطعة ←</span>
      </div>
    </Link>
  )
}

function hexSoft(hex: string, alpha: number) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
