"use client"

import { useEffect, useState } from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile(breakpoint = MOBILE_BREAKPOINT) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // This check ensures window is defined, preventing server-side execution.
    if (typeof window !== 'undefined') {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < breakpoint)
        }
        // Initial check
        checkIsMobile()
        // Listen for window resize
        window.addEventListener('resize', checkIsMobile)
        // Cleanup listener on component unmount
        return () => window.removeEventListener('resize', checkIs-mobile)
    }
  }, [breakpoint])

  return isMobile
}
