import { use3DTilt } from "../../hooks/use3DTilt.js";
import { useGlow } from "../../hooks/useGlow.js";
import "./home.css";
import { ArrowDownIcon, ArrowOutwardIcon } from "../../components/Icons.js";
import { useHomeDescription } from "../../hooks/useHomeDescription.js";
import { useSectionView } from "../../hooks/useSectionView.js";
import type { SectionProps } from "../../types.js";

function ContactBtn() {
	const { ref, handleMouseMove, handleMouseLeave } =
		use3DTilt<HTMLAnchorElement>(8);
	const { glow } = useGlow(7000);

	return (
		<a
			className={`contact-btn ${glow ? "glow" : ""} bg-main w-full justify-center text-[clamp(1.5rem,2.8vw,2.25rem)] no-hover:transform-none!`}
			href="#contact"
			ref={ref}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
		>
			Contacto
			<ArrowOutwardIcon />
		</a>
	);
}

export function Home({ setActiveSection }: SectionProps) {
	const ref = useSectionView("home", setActiveSection);
	const { phrases, index, nextPhrase } = useHomeDescription();

	return (
		<section id="home" className="h-[clamp(600px,140vw,100dvh)]" ref={ref}>
			<img
				src="assets/img/home-gradient.png"
				className="gradient"
				fetchPriority="high"
				alt="círculo gradiente con tonos verde"
			/>
			<div className="content px-[clamp(10px,7vw,131px)] max-xl:w-full gap-[clamp(20px,2.9vw,37px)] bottom-[clamp(120px,10.5vw,200px)] md:bottom-50">
				<header className="title animation-from-bottom-to-top max-xl:w-full px-[clamp(8px,2.5vw,32px)] py-[clamp(8px,1.25vw,16px)] rounded-[clamp(20px,5.7vw,73px)]">
					<h1 className="text-custom-white text-[clamp(1.5rem,10vw,8rem)]">
						SVL<span className="highlight">SOLUCIONES</span>
					</h1>
					<div className="available top-[clamp(19.25px,6.015625vw,77px)] left-[clamp(95.5px,29.84375vw,382px)] text-[clamp(0.625rem,1.25vw,1rem)] hidden md:flex">
						<div className="dot"></div>
						<span className="text">Disponible</span>
					</div>
				</header>
				<footer className="bottom animation-from-bottom-to-top max-md:flex-col max-md:gap-5">
					<article className="slogan overflow-hidden max-w-full max-md:mx-0">
						<p
							onAnimationEnd={nextPhrase}
							key={index}
							className={`
                ${index === 0 ? "animate-slogan-intro" : "animate-mask-reveal"}
                text motion-reduce:animate-none text-[clamp(1.2rem,2.8vw,2.25rem)]`}
						>
							{phrases[index % phrases.length]}
						</p>
					</article>
					<div className="button-wrapper flex justify-center">
						<ContactBtn />
					</div>
				</footer>
			</div>
			<a className="home-arrow" href="#services" aria-label="Go down button">
				<ArrowDownIcon />
			</a>
		</section>
	);
}
