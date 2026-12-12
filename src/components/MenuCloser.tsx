'use client'

import { useEffect } from 'react'

/** Closes the header dropdowns and the mobile menu on outside click, Escape or link choice. */
export function MenuCloser() {
  useEffect(() => {
    const open = () => Array.from(document.querySelectorAll<HTMLDetailsElement>('.nav__mega details[open]'))
    const onPointer = (e: PointerEvent) => {
      for (const d of open()) if (!d.contains(e.target as Node)) d.open = false
    }
    const toggle = () => document.getElementById('nav-toggle') as HTMLInputElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const t = toggle()
      if (t?.checked) t.checked = false
      for (const d of open()) {
        d.open = false
        d.querySelector('summary')?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element
      if (target.closest?.('.nav__mega a')) for (const d of open()) d.open = false
      // Mobile menu: choosing a link (or the theme / language buttons that navigate) closes it.
      if (target.closest?.('.nav a')) {
        const t = toggle()
        if (t) t.checked = false
      }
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
