import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSectionView } from "../../hooks/useSectionView.js";
import type { SectionProps } from "../../types.js";
import "./aboutus.css";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

function Experience() {
	const clients = [
		"agd",
		"bayer",
		"bunge",
		"corteva",
		"golden-peanut",
		"sowic",
	];

	const images = [
		"agd-bg",
		"bayer-bg",
		"bunge-bg",
		"corteva-bg",
		"golden-peanut-bg",
		"sowic-bg"
	]

	return (
		<section className="mt-[clamp(5rem,calc(1000px-100dvh),30rem)]">
			<h2 className="text-custom-white text-[clamp(2.5rem,6vw,6rem)] text-center animation-from-bottom-to-top">
				Experiencia
			</h2>

			<article className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[clamp(1rem,5vw,5rem)] mx-[clamp(1rem,5vw,5rem)] mt-5">
				{clients.map((client, index) => {
					const image = images[index]
					const path = "/assets/img/clients/bg";

					return (
						<div
							key={client}
							className="client-card relative overflow-hidden flex items-center justify-center h-64 rounded-2xl animation-from-bottom-to-top"
							style={{ animationDelay: `${index * 75}ms` }}
						>
							<picture className="client-bg absolute inset-x-0 inset-y-[-25%] brightness-60">
								<source
									media="(min-width: 1024px)"
									srcSet={`${path}/big/${image}-big.webp`}
								/>
								<source
									media="(min-width: 768px)"
									srcSet={`${path}/medium/${image}-medium.webp`}
								/>
								<img
									src={`${path}/small/${image}-small.webp`}
									alt=""
									className="size-full object-cover object-center"
									loading="lazy"
									decoding="async"
								/>
							</picture>

							<img
								src={`/assets/img/clients/client-${client}.png`}
								alt={client}
								className="relative z-10 size-50 object-contain brightness-0 invert"
							/>
						</div>
					);
				})}
			</article>
		</section>
	);
}

export function AboutUs({ setActiveSection }: SectionProps) {
	const ref = useSectionView("about-us", setActiveSection);


	useEffect(() => {
		let frame: number;

		const observer = new ResizeObserver(() => {
			cancelAnimationFrame(frame);

			frame = requestAnimationFrame(() => {
				ScrollTrigger.refresh();
			});
		});

		observer.observe(document.body);

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, []);

	useGSAP(() => {
		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: "#about-us",
				start: "top top",
				end: "bottom bottom",
				pin: ".progress-container",
				pinSpacing: false,
				scrub: true
			},
		});

		tl.fromTo(
			".progress-line",
			{ height: "0%" },
			{ height: "100%", ease: "none" },
		);

		document.fonts.ready.then(() => {
			ScrollTrigger.refresh();
		});
	});

	return (
		<>
			<section
				id="about-us"
				ref={ref}
				className="min-h-[200dvh] relative flex justify-center mt-40 md:mt-0 md:pt-40"
			>
				<div className="progress-container relative h-dvh md:h-[calc(100dvh-10rem)] w-3">
					<div className="progress-line bg-main w-full rounded-full absolute top-0 z-10" />
					<div className="bg-gray-500 w-full rounded-full absolute inset-y-0 z-0" />
				</div>

				<div className="glass absolute md:right-[calc(50%+clamp(1.5rem,8vw,12rem))] p-[clamp(1rem,2.5vw,2.5rem)] rounded-3xl animation-bottom-to-top animation-from-bottom-to-top">
					<span className="text-[clamp(1.5rem,3vw,3rem)] text-custom-white  text-balance">
						Transformamos
						<br /> <span className="text-main">información</span>
						<br /> en ingeniería.
					</span>
				</div>
				<div className="glass absolute md:left-[calc(50%+clamp(1.5rem,8vw,12rem))] mt-[clamp(12.5rem,40dvh,25rem)] p-[clamp(1rem,2.5vw,2.5rem)] rounded-3xl animation-from-bottom-to-top">
					<span className="text-[clamp(1.5rem,3vw,3rem)] text-custom-white  text-balance">
						Comprender
						<br />
						para <span className="text-main">resolver.</span>
					</span>
				</div>
				<div className="glass absolute md:right-[calc(50%+clamp(1.5rem,8vw,12rem))] mt-[clamp(25rem,80dvh,50rem)] p-[clamp(1rem,2.5vw,2.5rem)] rounded-3xl animation-from-bottom-to-top">
					<span className="text-[clamp(1.5rem,3vw,3rem)] text-custom-white  text-balance">
						Cada <span className="text-main">detalle</span> <br />
						tiene un <br />
						propósito.
					</span>
				</div>
				<div className="glass absolute md:left-[calc(50%+clamp(1.5rem,8vw,12rem))] 	mt-[clamp(37.5rem,120dvh,75rem)] p-[clamp(1rem,2.5vw,2.5rem)] rounded-3xl animation-from-bottom-to-top">
					<span className="text-[clamp(1.5rem,3vw,3rem)] text-custom-white  text-balance">
						Conectamos <br />
						<span className="text-main">tecnología</span>
						<br /> y conocimiento.
					</span>
				</div>
				<div className="glass absolute md:right-[calc(50%+clamp(1.5rem,8vw,12rem))] mt-[clamp(50rem,160dvh,100rem)] p-[clamp(1rem,2.5vw,2.5rem)] rounded-3xl animation-from-bottom-to-top">
					<span className="text-[clamp(1.5rem,3vw,3rem)] text-custom-white  text-balance">
						Del problema <br />
						al <span className="text-main">resultado</span>
					</span>
				</div>
			</section>
			<Experience />
		</>
	);
}
