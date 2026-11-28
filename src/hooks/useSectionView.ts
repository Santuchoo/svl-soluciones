import { useEffect, useRef } from 'react'
import type { SetActiveSection } from '../types.js'

export function useSectionView(name: string, setActiveSection: SetActiveSection, options: IntersectionObserverInit = {}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(name)
        }
      },
      {
        rootMargin: '-45% 0px -45% 0px',
        ...options
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [name, options, setActiveSection])

  return ref
}
