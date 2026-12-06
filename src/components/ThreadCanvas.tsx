import { useEffect, useRef } from 'react'

interface Props {
  color: string
  /** شدة الخطوط 0..1 */
  intensity?: number
}

/** خيوط قماش بتتحرك — الطبقة اللي بتحس إن الموقع "حي" */
export default function ThreadCanvas({ color, intensity = 0.5 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const colorRef = useRef(color)
  const mouseRef = useRef({ x: 0, y: 0 })
  const intensityRef = useRef(intensity)

  useEffect(() => {
    colorRef.current = color
    intensityRef.current = intensity
  }, [color, intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }

    const onMove = (event: PointerEvent) => {
      mouseRef.current.x = event.clientX / window.innerWidth - 0.5
      mouseRef.current.y = event.clientY / window.innerHeight - 0.5
    }

    const draw = (now: number) => {
      if (!width || !height) return
      const t = now / 1000
      ctx.clearRect(0, 0, width, height)

      const rgb = colorRef.current
      const lines = Math.max(18, Math.round(width / 34))
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (let i = 0; i < lines; i += 1) {
        const p = i / (lines - 1)
        const baseX = p * width + mx * 40 * (p - 0.5)
        const amp = 12 + (i % 5) * 7
        const speed = 0.22 + (i % 3) * 0.09

        ctx.beginPath()
        const accent = i % 6 === 0
        const alpha = (accent ? 0.16 : 0.055) + (i % 4) * 0.012
        ctx.strokeStyle = accent
          ? `rgba(${rgb}, ${alpha * intensityRef.current})`
          : `rgba(29, 26, 22, ${alpha * intensityRef.current})`
        ctx.lineWidth = accent ? 1.2 : 1

        const steps = 22
        for (let s = 0; s <= steps; s += 1) {
          const q = s / steps
          const y = q * height
          const wave =
            Math.sin(q * 5.2 + t * speed + i * 0.35) * amp +
            Math.sin(q * 11 + t * speed * 1.7) * amp * 0.24 +
            my * 26 * (q - 0.5)
          const x = baseX + wave
          if (s === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
    }

    const loop = (now: number) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })

    if (!reduced) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="thread-canvas" aria-hidden="true" />
}
