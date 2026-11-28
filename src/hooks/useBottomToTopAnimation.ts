import { useEffect } from 'react'

const animationSelector = '.animation-from-bottom-to-top'

export function useBottomToTopAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll(animationSelector)

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('animation-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('animation-visible')
          observer.unobserve(entry.target)
        })
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.15,
      },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}
