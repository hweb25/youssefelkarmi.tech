'use client'

import { useEffect } from 'react'

/** Closes the header dropdowns (<details class="nav__mega">) on outside click, Escape or link choice. */
export function MenuCloser() {
  useEffect(() => {
    const open = () => Array.from(document.querySelectorAll<HTMLDetailsElement>('.nav__mega details[open]'))
    const onPointer = (e: PointerEvent) => {
      for (const d of open()) if (!d.contains(e.target as Node)) d.open = false
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      for (const d of open()) {
        d.open = false
        d.querySelector('summary')?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('.nav__mega a')
      if (a) for (const d of open()) d.open = false
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])
  return null
}
