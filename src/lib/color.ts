export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ]
}

export const rgbCsv = (hex: string) => hexToRgb(hex).join(', ')

export function rgba(hex: string, alpha: number) {
  return `rgba(${rgbCsv(hex)}, ${alpha})`
}
