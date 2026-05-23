import { useRef } from 'react'
import { useCustomCursor } from '../hooks/useCustomCursor'

export function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useCustomCursor(dotRef, ringRef)

  return (
    <>
      <div className="cursor"      ref={dotRef}  />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}
