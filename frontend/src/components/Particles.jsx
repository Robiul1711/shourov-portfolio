import { useEffect, useRef } from 'react'

const LINK = 120

/** Drifting, linked dots. Pauses off screen and stays still for people who prefer reduced motion. */
export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let dots = [], w = 0, h = 0, frame = 0, visible = true

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ctx.strokeStyle = getComputedStyle(canvas).color
      dots.forEach((a, i) => {
        if (!still) {
          a.x = (a.x + a.vx + w) % w
          a.y = (a.y + a.vy + h) % h
        }
        ctx.globalAlpha = 0.6
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < dots.length; j++) {
          const d = Math.hypot(a.x - dots[j].x, a.y - dots[j].y)
          if (d > LINK) continue
          ctx.globalAlpha = 0.22 * (1 - d / LINK)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(dots[j].x, dots[j].y)
          ctx.stroke()
        }
      })
      if (!still && visible) frame = requestAnimationFrame(draw)
    }
    const restart = () => { cancelAnimationFrame(frame); draw() }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots = Array.from({ length: Math.min(70, Math.round((w * h) / 16000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }))
      restart()
    })
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) restart()
    })
    resize.observe(canvas)
    watch.observe(canvas)
    return () => { cancelAnimationFrame(frame); resize.disconnect(); watch.disconnect() }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 size-full text-accent" />
}
