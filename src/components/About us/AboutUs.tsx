import { useSectionView } from '../../hooks/useSectionView.js'
import type { SectionProps } from '../../types.d.ts'

export function AboutUs ({ setActiveSection }: SectionProps) {
  const ref = useSectionView('about-us', setActiveSection)

  return (
    <section id="about-us" ref={ref} className='min-h-dvh'></section>
  )
}
