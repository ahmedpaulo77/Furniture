import { useState } from 'react'
import { brand, faqs } from '../content/catalog'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const waText = encodeURIComponent(
    [`الاسم: ${name || '—'}`, `الموبايل: ${phone || '—'}`, '', message || 'عايز أستفسر عن قطعة.'].join('\n'),
  )

  return (
    <div className="page">
      <header className="page-head">
        <span className="kicker">تواصل</span>
        <h1>قوللنا على الغرفة، وإحنا نقوللك على القطعة.</h1>
        <p>
          ابعت مقاسات المكان أو صورة، وبنرد بترشيح موديل ومقاس وسعر في نفس اليوم. المعاينة في الورشة
          بموعد مسبق.
        </p>
      </header>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>بيانات مباشرة</h3>
          <ul>
            <li>
              <span>واتساب</span>
              <a href={`https://wa.me/${brand.phone}`} target="_blank" rel="noreferrer">
                {brand.phoneLabel}
              </a>
            </li>
            <li>
              <span>إيميل</span>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>
              <span>المعرض</span>
              <p>{brand.address}</p>
            </li>
            <li>
              <span>المواعيد</span>
              <p>{brand.hours}</p>
            </li>
            <li>
              <span>التسليم</span>
              <p>{brand.delivery}</p>
            </li>
          </ul>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault()
            window.open(`https://wa.me/${brand.phone}?text=${waText}`, '_blank', 'noopener')
          }}
        >
          <h3>أو ابعت من هنا</h3>
          <label>
            الاسم
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك" />
          </label>
          <label>
            الموبايل
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01xxxxxxxxx"
              inputMode="tel"
            />
          </label>
          <label>
            محتاج إيه؟
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="مثال: صالة ٤×٥ متر، عايزة ركنة ومحتاجة أعرف السعر"
            />
          </label>
          <button className="btn btn-dark btn-wide" type="submit">
            ابعت على واتساب
          </button>
          <p className="form-note">
            الفورم بيفتح واتساب برسالتك جاهزة — مفيش داتا بتتخزن على السيرفر.
          </p>
        </form>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">أسئلة</span>
            <h2>اللي بيتكرر علينا</h2>
          </div>
        </div>
        <div className="faq">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
