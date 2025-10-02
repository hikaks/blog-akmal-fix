'use client'

import { useEffect, useRef } from 'react'
import { initAccessibility, announce, motion, focus } from '@/lib/accessibility'

interface AccessibilityProviderProps {
  children: React.ReactNode
}

export function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    // Initialize accessibility features
    initAccessibility()

    // Handle focus management for modals and dialogs
    const handleFocusTrap = (event: CustomEvent) => {
      const { container } = event.detail
      
      if (container) {
        // Store current focus
        previousFocusRef.current = document.activeElement as HTMLElement
        
        // Trap focus within container
        const cleanup = focus.trapFocus(container)
        
        // Store cleanup function
        ;(container as any)._focusCleanup = cleanup
      }
    }

    const handleReleaseFocus = (event: CustomEvent) => {
      const { container } = event.detail
      
      if (container && (container as any)._focusCleanup) {
        // Cleanup focus trap
        ;(container as any)._focusCleanup()
        
        // Restore previous focus
        if (previousFocusRef.current) {
          focus.restoreFocus(previousFocusRef.current)
        }
      }
    }

    // Listen for custom focus trap events
    document.addEventListener('focus-trap', handleFocusTrap as EventListener)
    document.addEventListener('release-focus', handleReleaseFocus as EventListener)

    // Handle reduced motion preference changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleReducedMotionChange = () => {
      motion.applyReducedMotion()
      announce.message('Reduced motion preference updated')
    }

    mediaQuery.addEventListener('change', handleReducedMotionChange)

    // Handle screen reader announcements for route changes
    const handleRouteChange = () => {
      const mainContent = document.getElementById('main-content')
      if (mainContent) {
        mainContent.focus()
        announce.message('Page content updated')
      }
    }

    // Listen for route changes (Next.js specific)
    if (typeof window !== 'undefined') {
      window.addEventListener('routeChangeComplete', handleRouteChange)
    }

    // Cleanup
    return () => {
      document.removeEventListener('focus-trap', handleFocusTrap as EventListener)
      document.removeEventListener('release-focus', handleReleaseFocus as EventListener)
      mediaQuery.removeEventListener('change', handleReducedMotionChange)
      window.removeEventListener('routeChangeComplete', handleRouteChange)
    }
  }, [])

  return <>{children}</>
}

// Hook for accessibility features
export function useAccessibility() {
  const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    announce.message(message, priority)
  }

  const trapFocus = (container: HTMLElement) => {
    const event = new CustomEvent('focus-trap', { detail: { container } })
    document.dispatchEvent(event)
  }

  const releaseFocus = (container: HTMLElement) => {
    const event = new CustomEvent('release-focus', { detail: { container } })
    document.dispatchEvent(event)
  }

  const prefersReducedMotion = () => motion.prefersReduced()

  return {
    announceToScreenReader,
    trapFocus,
    releaseFocus,
    prefersReducedMotion,
  }
}