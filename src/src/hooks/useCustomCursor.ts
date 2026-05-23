import { useEffect, useRef, useCallback } from 'react'

/**
 * Drives the custom dot + ring cursor.
 * The dot snaps instantly; the ring follows with lerp.
 */
export function useCustomCursor(
  cursorRef: React.RefObject<HTMLDivElement | null>,
  ringRef: React.RefObject<HTMLDivElement | null>,
): void {
  const mouse = useRef({ x: 0, y: 0 })
  const ring  = useRef({ x: 0, y: 0 })
  const raf   = useRef<number>(0)

  const animate = useCallback(() => {
    ring.current.x += (mouse.current.x - ring.current.x) * 0.12
    ring.current.y += (mouse.current.y - ring.current.y) * 0.12

    if (ringRef.current) {
      ringRef.current.style.left = `${ring.current.x}px`
      ringRef.current.style.top  = `${ring.current.y}px`
    }

    raf.current = requestAnimationFrame(animate)
  }, [ringRef])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY

      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top  = `${e.clientY}px`
      }
    }

    const onEnter = () => ringRef.current?.classList.add('expand')
    const onLeave = () => ringRef.current?.classList.remove('expand')

    document.addEventListener('mousemove', onMove)

    const interactives = document.querySelectorAll<HTMLElement>('a, button, .service-card')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    raf.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      cancelAnimationFrame(raf.current)
    }
  }, [animate, cursorRef, ringRef])
}
