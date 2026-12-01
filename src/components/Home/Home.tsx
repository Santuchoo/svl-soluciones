import { use3DTilt } from "../../hooks/use3DTilt.js";
import { useGlow } from '../../hooks/useGlow.js';
import './home.css'
import { useSectionView } from '../../hooks/useSectionView.js'
import type { SectionProps } from '../../types.d.ts'
import { useHomeDescription } from "../../hooks/useHomeDescription.js";

function ContactBtn() {
  const { ref, handleMouseMove, handleMouseLeave } = use3DTilt<HTMLAnchorElement>(8);
  const { glow } = useGlow(7000)

  return (
    <a
      className={`contact-btn ${glow ? 'glow' : ''}`}
      href='#contact'
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      Contacto<span className="material-symbols-outlined icon">arrow_outward</span>
    </a>
  )
}

export function Home({ setActiveSection }: SectionProps) {
  const ref = useSectionView('home', setActiveSection)
  const { phrases, index, nextPhrase } = useHomeDescription()

  return (
    <section
      id="home"
      ref={ref}
    >

      <img
        src='assets/img/home-gradient.png'
        className="gradient"
        alt="círculo gradiente con tonos verde" />
      <div className="content">
        <header className="title animation-from-bottom-to-top">
          <h1>SVL<span className="highlight">SOLUCIONES</span></h1>
          <div className="available">
            <div className="dot"></div>
            <span className="text">Disponible</span>
          </div>
        </header>
        <footer className="bottom animation-from-bottom-to-top">
          <article className="slogan overflow-hidden">
            <p
              onAnimationEnd={nextPhrase}
              key={index}
              className={`
                ${index === 0 ? 'animate-slogan-intro' : 'animate-mask-reveal'}
                text motion-reduce:animate-none`}
            >{phrases[index % phrases.length]}</p>
          </article>
          <div className="button-wrapper flex ">
            <ContactBtn />
          </div>
        </footer>
      </div>
      <a className="home-arrow material-symbols-outlined" href="#services">keyboard_arrow_down</a>

    </section>
  )
}
