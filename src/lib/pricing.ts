import type { Group, Option, Product, ProductSize } from '../content/catalog'

export type Selection = Record<string, string | string[]>

export interface QuoteLine {
  key: string
  label: string
  hint?: string
  amount: number
}

export interface Quote {
  product: Product
  size: ProductSize
  lines: QuoteLine[]
  total: number
  down: number
  monthly: number
  months: number
  primaryHex: string
  secondaryHex: string
}

const round50 = (n: number) => Math.round(n / 50) * 50

export function defaultSelection(product: Product): Selection {
  const next: Selection = {}
  product.groups.forEach((group) => {
    if (group.kind === 'extra') next[group.id] = []
    else next[group.id] = group.options[0]?.id ?? ''
  })
  return next
}

export function selectedOption(group: Group, value: string | string[] | undefined): Option | undefined {
  const id = Array.isArray(value) ? value[0] : value
  return group.options.find((option) => option.id === id) ?? group.options[0]
}

export function selectedOptions(group: Group, value: string | string[] | undefined): Option[] {
  if (!Array.isArray(value)) return []
  return group.options.filter((option) => value.includes(option.id))
}

export function quoteOf(
  product: Product,
  sizeId: string,
  selection: Selection,
  downPct: number,
  months: number,
): Quote {
  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0]
  const lines: QuoteLine[] = []

  lines.push({ key: 'frame', label: 'الهيكل والنجارة', hint: 'خشب موسكي مجفف', amount: product.base })

  const fabricGroup = product.groups.find((g) => g.kind === 'fabric')
  const fabric = fabricGroup ? selectedOption(fabricGroup, selection[fabricGroup.id]) : undefined
  const multiplier = fabric?.multiplier ?? 1

  if (product.ratePerMeter > 0) {
    const meters = size.widthCm / 100
    const amount = round50(product.ratePerMeter * meters * multiplier)
    lines.push({
      key: 'fabric',
      label: 'قماش وتنجيد',
      hint: `${product.ratePerMeter.toLocaleString('en-US')} ج.م/م × ${meters.toFixed(2)} م × ${multiplier.toFixed(2)}`,
      amount,
    })
  }

  if (size.delta > 0) {
    lines.push({ key: 'size', label: 'فرق المقاس', hint: size.label, amount: size.delta })
  }

  let legsHex = '#8A5B3B'
  product.groups
    .filter((group) => group.kind !== 'fabric')
    .forEach((group) => {
      if (group.kind === 'choice') {
        const option = selectedOption(group, selection[group.id])
        if (group.id === 'legs' && option?.hex) legsHex = option.hex
        if (option?.delta) {
          lines.push({ key: `${group.id}-${option.id}`, label: option.label, hint: group.label, amount: option.delta })
        }
      } else {
        selectedOptions(group, selection[group.id]).forEach((option) => {
          lines.push({
            key: `${group.id}-${option.id}`,
            label: option.label,
            hint: option.note,
            amount: option.delta ?? 0,
          })
        })
      }
    })

  const total = round50(lines.reduce((sum, line) => sum + line.amount, 0))
  const down = round50((total * downPct) / 100)
  const m = months > 0 ? months : 1
  const monthly = Math.ceil((total - down) / m / 10) * 10

  const finishGroup = product.groups.find((g) => g.kind === 'choice' && g.id === 'finish')
  const finish = finishGroup ? selectedOption(finishGroup, selection[finishGroup.id]) : undefined

  return {
    product,
    size,
    lines,
    total,
    down,
    monthly,
    months: m,
    primaryHex: fabric?.hex ?? finish?.hex ?? '#CBB79A',
    secondaryHex: legsHex,
  }
}

export function summaryText(quote: Quote, brandName: string): string {
  const { product, size, total, down, monthly, months } = quote
  const rows = [
    `${brandName} — ملخص الطلب`,
    `القطعة: ${product.name} (${product.tagline})`,
    `المقاس: ${size.widthCm} × ${size.depthCm} سم`,
    ...quote.lines.map((line) => `• ${line.label}: ${line.amount.toLocaleString('en-US')} ج.م`),
    `الإجمالي التقديري: ${total.toLocaleString('en-US')} ج.م`,
    down > 0
      ? `مقدم ${down.toLocaleString('en-US')} ج.م + ${months} قسط × ${monthly.toLocaleString('en-US')} ج.م`
      : `تقسيط ${months} شهر × ${monthly.toLocaleString('en-US')} ج.م`,
  ]
  return rows.join('\n')
}

export function whatsappMessage(quote: Quote, phone: string, brandName: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(summaryText(quote, brandName))}`
}
