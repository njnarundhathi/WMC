'use client'

import { useEffect, useRef, useState } from 'react'

export default function Counter({
  to,
  suffix = '',
  decimal = false,
  duration = 1800,
}: {
  to: number
  suffix?: string
  decimal?: boolean
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const ease = 1 - Math.pow(1 - progress, 3)
            setCount(ease * to)
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [to, duration])

  const display = decimal
    ? count.toFixed(2)
    : Math.round(count).toLocaleString()

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  )
}
