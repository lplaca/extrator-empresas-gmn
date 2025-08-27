"use client"

import { useEffect } from "react"

export function BadgeRemover() {
  useEffect(() => {
    const kill = () => {
      const links = Array.from(document.querySelectorAll('a[href*="v0.dev"]'))
      links.forEach((a: Element) => {
        if (a.textContent?.toLowerCase().includes("built with")) {
          const box = a.closest("div") ?? a.parentElement
          box?.remove()
        }
      })
    }
    kill()
    const obs = new MutationObserver(kill)
    obs.observe(document.body, { childList: true, subtree: true })
    return () => obs.disconnect()
  }, [])

  return null
}
