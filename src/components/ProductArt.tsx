import type { ArtKind } from '../content/catalog'

interface Props {
  kind: ArtKind
  primaryHex: string
  secondaryHex: string
  widthCm: number
  seats: number
}

const W = 760
const H = 520
const FLOOR = 418

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ]
}

function mix(hex: string, target: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hex)
  const [r2, g2, b2] = hexToRgb(target)
  const c = (a: number, b: number) => Math.round(a + (b - a) * t)
  return `rgb(${c(r1, r2)}, ${c(g1, g2)}, ${c(b1, b2)})`
}

const lighten = (hex: string, t: number) => mix(hex, '#FFFFFF', t)
const darken = (hex: string, t: number) => mix(hex, '#1A1512', t)

export default function ProductArt({ kind, primaryHex, secondaryHex, widthCm, seats }: Props) {
  const scale = kind === 'chair' ? 2.5 : kind === 'table' ? 2.25 : 1.5
  const bodyW = Math.min(widthCm * scale, 570)
  const left = (W - bodyW) / 2
  const right = left + bodyW

  const shadeDeep = darken(primaryHex, 0.5)
  const shadeMid = darken(primaryHex, 0.28)
  const cushion = lighten(primaryHex, 0.1)
  const piping = darken(primaryHex, 0.62)

  const armW = Math.min(kind === 'chair' ? 26 : 34, bodyW * 0.11)
  const legH = 18
  const frameBottom = FLOOR - legH
  const frameTop = 350
  const cushionTop = 316
  const backTop = 226
  const gap = 7
  const innerLeft = left + armW - 3
  const innerW = right - armW + 3 - innerLeft
  const seatW = (innerW - gap * (seats - 1)) / Math.max(seats, 1)
  const xs = Array.from({ length: Math.max(seats, 1) }, (_, i) => innerLeft + i * (seatW + gap))

  const shadow = (
    <ellipse cx={W / 2} cy={FLOOR + 4} rx={bodyW * 0.52} ry="16" fill="rgba(26,21,18,0.14)" />
  )

  const dimension = (
    <g opacity="0.75">
      <line x1={left} y1={FLOOR + 42} x2={right} y2={FLOOR + 42} stroke="rgba(26,21,18,0.25)" strokeWidth="1" />
      <line x1={left} y1={FLOOR + 36} x2={left} y2={FLOOR + 48} stroke="rgba(26,21,18,0.25)" strokeWidth="1" />
      <line x1={right} y1={FLOOR + 36} x2={right} y2={FLOOR + 48} stroke="rgba(26,21,18,0.25)" strokeWidth="1" />
      <text x={(left + right) / 2} y={FLOOR + 37} textAnchor="middle" fontSize="14" fill="rgba(26,21,18,0.55)">
        {widthCm} سم
      </text>
    </g>
  )

  if (kind === 'table') {
    const topY = 286
    const topH = 24
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="product-art" role="img" aria-label={`طاولة بعرض ${widthCm} سم`}>
        <title>طاولة</title>
        <defs>
          <linearGradient id="tableTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lighten(primaryHex, 0.18)} />
            <stop offset="100%" stopColor={primaryHex} />
          </linearGradient>
        </defs>
        {shadow}
        <rect x={left} y={topY} width={bodyW} height={topH} rx={9} fill="url(#tableTop)" stroke={piping} strokeOpacity="0.25" />
        <rect x={left} y={topY + topH} width={bodyW} height={12} rx={5} fill={shadeMid} />
        <rect x={left + 26} y={topY + 12} width={14} height={FLOOR - topY - 12} fill={secondaryHex} rx={4} />
        <rect x={right - 40} y={topY + 12} width={14} height={FLOOR - topY - 12} fill={secondaryHex} rx={4} />
        <rect x={left + 40} y={FLOOR - 60} width={bodyW - 80} height={9} rx={4} fill={darken(secondaryHex, 0.2)} />
        {dimension}
      </svg>
    )
  }

  const isChair = kind === 'chair'

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="product-art"
      role="img"
      aria-label={`${isChair ? 'فوتيه' : kind === 'corner' ? 'ركنة' : kind === 'bed' ? 'كنبة سرير' : 'كنبة'} بعرض ${widthCm} سم`}
    >
      <title>{isChair ? 'فوتيه' : 'كنبة'}</title>
      <defs>
        <linearGradient id="seatFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighten(primaryHex, 0.22)} />
          <stop offset="100%" stopColor={primaryHex} />
        </linearGradient>
      </defs>

      {shadow}

      {/* الضهر */}
      <rect x={left - 4} y={backTop} width={bodyW + 8} height={frameTop - backTop + 26} rx={isChair ? 22 : 16} fill={shadeDeep} />

      {/* مساند الضهر */}
      {xs.map((x, i) => (
        <g key={`b-${i}`}>
          <rect
            x={x}
            y={backTop + 14}
            width={seatW}
            height={100}
            rx={isChair ? 20 : 12}
            fill={shadeMid}
            stroke={piping}
            strokeWidth={1}
            strokeOpacity={0.22}
          />
          <line
            x1={x + seatW / 2}
            y1={backTop + 26}
            x2={x + seatW / 2}
            y2={backTop + 104}
            stroke={lighten(primaryHex, 0.3)}
            strokeOpacity={0.22}
            strokeWidth={1}
          />
        </g>
      ))}

      {/* الشاسيه */}
      <rect x={left - 6} y={frameTop} width={bodyW + 12} height={frameBottom - frameTop} rx={9} fill={shadeMid} />

      {kind === 'bed' && (
        <g>
          <rect
            x={innerLeft - 6}
            y={frameBottom - 42}
            width={innerW + 12}
            height={58}
            rx={11}
            fill={lighten(primaryHex, 0.18)}
            stroke={piping}
            strokeWidth={1}
            strokeOpacity={0.26}
          />
          <line
            x1={innerLeft + 2}
            y1={frameBottom - 13}
            x2={innerLeft + innerW - 2}
            y2={frameBottom - 13}
            stroke={piping}
            strokeDasharray="5 6"
            strokeOpacity="0.3"
          />
        </g>
      )}

      {/* وسائد الجلوس */}
      {xs.map((x, i) => (
        <g key={`s-${i}`}>
          <rect
            x={x}
            y={cushionTop}
            width={seatW}
            height={34}
            rx={isChair ? 16 : 10}
            fill="url(#seatFace)"
            stroke={piping}
            strokeWidth={1}
            strokeOpacity={0.22}
          />
          <line
            x1={x + 12}
            y1={cushionTop + 12}
            x2={x + seatW - 12}
            y2={cushionTop + 12}
            stroke={lighten(primaryHex, 0.45)}
            strokeWidth={2}
            strokeOpacity={0.18}
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* المساند */}
      <rect
        x={left - 8}
        y={frameTop - (isChair ? 54 : 62)}
        width={armW + 5}
        height={frameBottom - frameTop + (isChair ? 54 : 62)}
        rx={isChair ? 18 : 14}
        fill={cushion}
        stroke={piping}
        strokeWidth={1}
        strokeOpacity={0.2}
      />
      <rect
        x={right - armW + 3}
        y={frameTop - (isChair ? 54 : 62)}
        width={armW + 5}
        height={frameBottom - frameTop + (isChair ? 54 : 62)}
        rx={isChair ? 18 : 14}
        fill={cushion}
        stroke={piping}
        strokeWidth={1}
        strokeOpacity={0.2}
      />

      {kind === 'corner' && (
        <g>
          <rect
            x={left + bodyW * 0.42}
            y={frameTop - 10}
            width={bodyW * 0.56}
            height={frameBottom - frameTop + 28}
            rx={13}
            fill={cushion}
            stroke={piping}
            strokeWidth={1}
            strokeOpacity={0.2}
          />
          <rect
            x={left + bodyW * 0.46}
            y={frameTop - 28}
            width={bodyW * 0.48}
            height={30}
            rx={10}
            fill="url(#seatFace)"
            stroke={piping}
            strokeWidth={1}
            strokeOpacity={0.2}
          />
        </g>
      )}

      {[left + 20, right - 34].map((x, i) => (
        <rect key={`l-${i}`} x={x} y={frameBottom} width={12} height={legH} rx={3} fill={secondaryHex} />
      ))}

      {dimension}
    </svg>
  )
}
