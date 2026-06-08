import { useEffect, useRef } from 'react'

export default function HeroBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId, t = 0

    function resize() {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const COLS = 68
    const ROWS = 40

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const W  = canvas.width
      const H  = canvas.height
      // sphere sits between the two columns — slightly right of center
      const cx = W * 0.52
      const cy = H * 0.48
      const R  = Math.min(W, H) * 0.46

      const sx = W / COLS
      const sy = H / ROWS

      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          const x    = (c + 0.5) * sx
          const y    = (r + 0.5) * sy
          const dist = Math.hypot(x - cx, y - cy)
          const fall = Math.max(0, 1 - dist / R)

          // two ripple rings expanding outward
          const w1 = (Math.sin(dist * 0.030 - t * 2.6)       * 0.5 + 0.5)
          const w2 = (Math.sin(dist * 0.020 - t * 1.5 + 1.2) * 0.5 + 0.5)

          const alpha = 0.055 + fall * (w1 * 0.30 + w2 * 0.14)
          if (alpha < 0.015) continue

          ctx.beginPath()
          ctx.arc(x, y, 0.9 + alpha * 2.0, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`
          ctx.fill()
        }
      }

      t += 0.014
      animId = requestAnimationFrame(frame)
    }

    frame()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
    />
  )
}
