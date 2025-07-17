"use client"

import { useEffect, useState } from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile(breakpoint = MOBILE_BREAKPOINT) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check on initial load
    if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth < breakpoint)
    }
    
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < breakpoint)
    }

    window.addEventListener('resize', checkIsMobile)
    return () => window.removeEventListener('resize', checkIsMobile)
  }, [breakpoint])

  return isMobile
}
