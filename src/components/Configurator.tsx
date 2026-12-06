import { useState } from 'react'
import { brand, finance } from '../content/catalog'
import type { Product } from '../content/catalog'
import { selectedOption, summaryText, whatsappMessage } from '../lib/pricing'
import type { Quote, Selection } from '../lib/pricing'
import { egp } from '../lib/format'
import { useCountUp } from '../hooks/useCountUp'

interface Props {
  product: Product
  quote: Quote
  selection: Selection
  sizeId: string
  downPct: number
  months: number
  onSize: (id: string) => void
  onPick: (groupId: string, optionId: string) => void
  onDown: (pct: number) => void
  onMonths: (months: number) => void
}

export default function Configurator({
  product,
  quote,
  selection,
  sizeId,
  downPct,
  months,
  onSize,
  onPick,
  onDown,
  onMonths,
}: Props) {
  const [copied, setCopied] = useState(false)
  const total = useCountUp(quote.total)

  async function copy() {
    try {
      await navigator.clipboard.writeText(summaryText(quote, brand.name))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="configurator">
      <section className="config-block">
        <div className="config-head">
          <span className="config-num">٠١</span>
          <h3>المقاس</h3>
          <em>
            {quote.size.widthCm} × {quote.size.depthCm} سم
          </em>
        </div>
        <div className="size-list">
          {product.sizes.map((size) => (
            <button
              key={size.id}
              className={`size ${size.id === sizeId ? 'is-active' : ''}`}
              aria-pressed={size.id === sizeId}
              onClick={() => onSize(size.id)}
            >
              <span>{size.label}</span>
              <small>{size.widthCm} × {size.depthCm} سم</small>
            </button>
          ))}
        </div>
      </section>

      {product.groups.map((group, index) => {
        const picked = group.kind === 'fabric' ? selectedOption(group, selection[group.id]) : undefined
        const extraValue = selection[group.id]
        const extraIds = Array.isArray(extraValue) ? extraValue : []

        return (
          <section className="config-block" key={group.id}>
            <div className="config-head">
              <span className="config-num">{`٠${index + 2}`}</span>
              <h3>{group.label}</h3>
              <em>
                {group.kind === 'extra'
                  ? extraIds.length
                    ? `${extraIds.length} مختارة`
                    : group.hint ?? 'اختياري'
                  : picked?.label ?? group.hint}
              </em>
            </div>

            {group.kind === 'fabric' ? (
              <>
                <div className="swatch-row">
                  {group.options.map((option) => (
                    <button
                      key={option.id}
                      className={`swatch ${selection[group.id] === option.id ? 'is-active' : ''}`}
                      aria-pressed={selection[group.id] === option.id}
                      onClick={() => onPick(group.id, option.id)}
                    >
                      <span
                        className="swatch-chip"
                        style={{
                          background: `radial-gradient(circle at 32% 26%, ${option.hex}, ${option.hex} 58%, rgba(0,0,0,0.35))`,
                        }}
                      />
                      <span className="swatch-label">{option.label}</span>
                    </button>
                  ))}
                </div>
                {picked?.note && <p className="config-note">{picked.note}</p>}
              </>
            ) : (
              <div className="pill-row">
                {group.options.map((option) => {
                  const active =
                    group.kind === 'extra'
                      ? extraIds.includes(option.id)
                      : selection[group.id] === option.id

                  return (
                    <button
                      key={option.id}
                      className={`option-pill ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => onPick(group.id, option.id)}
                    >
                      {option.hex && <span className="pill-dot" style={{ background: option.hex }} />}
                      {option.label}
                      {option.delta ? <small>+{egp(option.delta)}</small> : null}
                    </button>
                  )
                })}
              </div>
            )}
          </section>
        )
      })}

      <div className="checkout">
        <div className="checkout-top">
          <span>الإجمالي التقديري</span>
          <span className="checkout-tag">{quote.product.name}</span>
        </div>
        <div className="checkout-total">{egp(Math.round(total))}</div>

        <ul className="checkout-lines">
          {quote.lines.map((line) => (
            <li key={line.key}>
              <div>
                <span>{line.label}</span>
                {line.hint && <small>{line.hint}</small>}
              </div>
              <b>{egp(line.amount)}</b>
            </li>
          ))}
        </ul>

        <div className="installments">
          <div className="inst-row">
            <span>المقدم</span>
            <div className="mini-row">
              {finance.downPayments.map((pct) => (
                <button
                  key={pct}
                  className={`mini ${downPct === pct ? 'is-active' : ''}`}
                  aria-pressed={downPct === pct}
                  onClick={() => onDown(pct)}
                >
                  {pct === 0 ? 'بدون' : `${pct}٪`}
                </button>
              ))}
            </div>
          </div>
          <div className="inst-row">
            <span>الشهور</span>
            <div className="mini-row">
              {finance.months.map((m) => (
                <button
                  key={m}
                  className={`mini ${months === m ? 'is-active' : ''}`}
                  aria-pressed={months === m}
                  onClick={() => onMonths(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="inst-result">
            <span>{quote.down > 0 ? `مقدم ${egp(quote.down)} +` : 'بدون مقدم'}</span>
            <strong>{egp(quote.monthly)}</strong>
            <span>× {quote.months} شهر</span>
          </div>
        </div>

        <a
          className="btn btn-dark btn-wide"
          href={whatsappMessage(quote, brand.phone, brand.name)}
          target="_blank"
          rel="noreferrer"
        >
          ابعت الطلب على واتساب
        </a>
        <div className="checkout-actions">
          <button className="link-btn" onClick={copy}>
            {copied ? 'تم النسخ ✓' : 'انسخ الملخص'}
          </button>
          <button className="link-btn" onClick={() => window.print()}>
            طباعة العرض
          </button>
        </div>
        <p className="checkout-note">
          الأسعار تقديرية وتشمل التوصيل داخل {brand.city}. {finance.note}
        </p>
      </div>
    </div>
  )
}
