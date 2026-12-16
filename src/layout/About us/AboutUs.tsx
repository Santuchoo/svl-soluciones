import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSectionView } from "../../hooks/useSectionView.js";
import type { SectionProps } from "../../types.js";
import "./aboutus.css";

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
		"vast-sunflower-field-bright-blue-sky.jpg",
		"colorful-farm-fields-from-sunflower-wheat-rye-corn.jpg",
		"farmer ipad hero 1.webp",
		"jonpauling-windmill-8119481.jpg",
		"peanuts-table-1024x731.jpg",
		"workers-examining-work.jpg"
	]

	return (
		<section className="mt-20">
			<h3 className="text-custom-white text-6xl text-center">Experiencia</h3>
			<article className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-20 mx-20 mt-5">
				{clients.map((client, index) => (
					<div
						key={client}
						className="client-card relative overflow-hidden flex items-center justify-center h-64 rounded-2xl"
					>
						<div
							className="client-bg absolute inset-x-0 inset-y-[-25%] bg-cover bg-center brightness-60"
							style={{
								backgroundImage: `url("/assets/img/${images[index]}")`,
							}}
						/>

						<img
							src={`/assets/img/clients/client-${client}.png`}
							alt={client}
							className="relative z-10 size-50 object-contain brightness-0 invert"
						/>
					</div>
				))}
			</article>
		</section>
	);
}

export function AboutUs({ setActiveSection }: SectionProps) {
	const ref = useSectionView("about-us", setActiveSection);

	useGSAP(() => {
		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: "#about-us",
				start: "top top",
				end: "bottom bottom",
				pin: ".progress-container",
				pinSpacing: false,
				scrub: true,
			},
		});

		tl.fromTo(
			".progress-line",
			{ height: "0%" },
			{ height: "100%", ease: "none" },
		);
	});

	return (
		<>
			<section
				id="about-us"
				ref={ref}
				className="min-h-[200dvh] relative flex justify-center pt-40"
			>
				<div className="progress-container relative h-[calc(100dvh-10rem)] w-3">
					<div className="progress-line bg-main w-full rounded-full absolute top-0 z-10" />
					<div className="bg-gray-500 w-full rounded-full absolute inset-y-0 z-0" />
				</div>

				<div className="glass absolute right-70 p-10 rounded-3xl animation-bottom-to-top animation-from-bottom-to-top">
					<span className="text-5xl text-custom-white  text-balance">
						Transformamos
						<br /> <span className="text-main">información</span>
						<br /> en ingeniería.
					</span>
				</div>
				<div className="glass absolute left-70 mt-100 p-10 rounded-3xl animation-from-bottom-to-top">
					<span className="text-5xl text-custom-white  text-balance">
						Comprender
						<br />
						para <span className="text-main">resolver.</span>
					</span>
				</div>
				<div className="glass absolute right-70 mt-200 p-10 rounded-3xl animation-from-bottom-to-top">
					<span className="text-5xl text-custom-white  text-balance">
						Cada <span className="text-main">detalle</span> <br />
						tiene un <br />
						propósito.
					</span>
				</div>
				<div className="glass absolute left-70 mt-300 p-10 rounded-3xl animation-from-bottom-to-top">
					<span className="text-5xl text-custom-white  text-balance">
						Conectamos <br />
						<span className="text-main">tecnología</span>
						<br /> y conocimiento.
					</span>
				</div>
				<div className="glass absolute right-70 mt-400 p-10 rounded-3xl animation-from-bottom-to-top">
					<span className="text-5xl text-custom-white  text-balance">
						Del problema <br />
						al <span className="text-main">resultado</span>
					</span>
				</div>
			</section>
			<Experience />
		</>
	);
}
