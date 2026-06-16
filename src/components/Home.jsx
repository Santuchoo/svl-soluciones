import gradientCircle from '../assets/img/home-gradient.png'
import { use3DTilt } from "../hooks/use3DTilt";
import { useGlow } from '../hooks/useGlow';

function ContactBtn() {
  const { ref, handleMouseMove, handleMouseLeave } = use3DTilt(8);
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

export function Home() {
  return (
    <section 
      id="home"
    >
      
      <img
        src={gradientCircle}
        className="gradient"
        alt="círculo gradiente con tonos verde" />
      <div className="content">
        <header className="title">
          <h1>SVL<span className="highlight">SOLUCIONES</span></h1>
          <div className="available">
            <div className="dot"></div>
            <span className="text">Disponible</span>
          </div>
        </header>
        <div className="bottom">
          <div className="slogan">
            <p className="text">Creamos lo que tu proyecto necesita para avanzar.</p>
          </div>
          <div className="button-wrapper">
            <ContactBtn />
          </div>
        </div>
      </div>
      <a className="home-arrow material-symbols-outlined" href="#services">keyboard_arrow_down</a>
    
    </section>
  )
}