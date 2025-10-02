'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export function SkipLink() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <>
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transform transition-all duration-200"
        onClick={(e) => {
          e.preventDefault()
          const target = document.getElementById('main-content')
          if (target) {
            target.focus()
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }}
      >
        Skip to main content
      </Link>
      
      <Link
        href="#navigation"
        className="sr-only focus:not-sr-only focus:absolute focus:top-16 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transform transition-all duration-200"
        onClick={(e) => {
          e.preventDefault()
          const target = document.querySelector('nav[role="navigation"]')
          if (target) {
            const firstFocusable = target.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') as HTMLElement
            if (firstFocusable) {
              firstFocusable.focus()
            }
            target.scrollIntoView({ behavior: 'smooth' })
          }
        }}
      >
        Skip to navigation
      </Link>

      <Link
        href="#search"
        className="sr-only focus:not-sr-only focus:absolute focus:top-28 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transform transition-all duration-200"
        onClick={(e) => {
          e.preventDefault()
          const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement
          if (searchInput) {
            searchInput.focus()
            searchInput.scrollIntoView({ behavior: 'smooth' })
          }
        }}
      >
        Skip to search
      </Link>
    </>
  )
}