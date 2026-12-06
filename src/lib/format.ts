export const money = (n: number) => n.toLocaleString('en-US')

export const egp = (n: number) => `${n.toLocaleString('en-US')} ج.م`

export const cm = (n: number) => `${n} سم`

export const discountPercent = (from: number, to: number) =>
  Math.round(((from - to) / from) * 100)
