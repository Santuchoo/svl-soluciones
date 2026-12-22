import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
	CallIcon,
	LocationIcon,
	MailIcon
} from "../../components/Icons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function FooterCard({
	title,
	items,
	anchors,
	icons,
	targetBlank,
}: {
	title: string;
	items: string[];
	anchors?: string[];
	icons?: ReactNode[];
	targetBlank?: boolean[];
}) {
	return (
		<div className="flex flex-col gap-2 relative z-10 ">
			<h4 className="font-medium text-main">{title}</h4>
			<ul className="font-light">
				{items?.map((item, index) => (
					<li key={index} className="flex items-center gap-2">
						{icons?.[index]}
						{anchors?.[index] ? (
							<a
								href={anchors[index]}
								className="hover:underline"
								target={targetBlank?.[index] ? "_blank" : "_self"}
								rel="noopener noreferrer"
							>
								{item}
							</a>
						) : (
							item
						)}
					</li>
				))}
			</ul>
		</div>
	);
}

function Footer() {
	const footerRef = useRef<HTMLElement>(null);
	const [cols, setCols] = useState(0);
	const [rows, setRows] = useState(0);

	const boxSize = 20;
	const gap = 20;

	useEffect(() => {
		const footer = footerRef.current;

		if (!footer) return;

		const observer = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect;

			setCols(Math.floor((width + gap) / (boxSize + gap)));
			setRows(Math.floor((height + gap) / (boxSize + gap)));
		});

		observer.observe(footer);

		return () => observer.disconnect();
	}, []);

	useGSAP(
		() => {
			if (!cols || !rows) return;
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: footerRef.current,
				},
			});
			if (!cols) return;

			tl.to("#footer .footerBox", {
				scale: 0.1,
				opacity: 0.4,
				ease: "bounce.out",
				stagger: {
					from: "random",
					amount: 1,
				},
			})
				.fromTo(
					"#footer h3",
					{
						opacity: 0,
						filter: "blur(10px)",
						y: 8,
					},
					{
						opacity: 1,
						filter: "blur(0px)",
						y: 0,
						duration: 0.6,
						ease: "power2.out",
					},
					">-=0.67",
				)
				.fromTo(
					"#footerAside h4, #footerAside li",
					{
						opacity: 0,
						filter: "blur(5px)",
						y: 8,
					},
					{
						opacity: 1,
						filter: "blur(0px)",
						y: 0,
						duration: 0.6,
						ease: "power1.inOut",
						stagger: {
							each: 0.04,
						},
					},
					">-=0.3",
				);
		},
		{
			dependencies: [cols, rows],
			revertOnUpdate: true,
		},
	);

	return (
		<footer
			ref={footerRef}
			id="footer"
			className="flex items-center overflow-hidden relative min-h-55"
		>
			<div className="mx-[clamp(1.25rem,4vw,5rem)] text-custom-white flex flex-col xl:flex-row w-full items-center gap-10 xl:gap-20 py-10">
				<h3 className="text-[clamp(4rem,12vw,10rem)] font-bold text-main relative z-10 opacity-0">
					SVL
				</h3>
				<aside
					className="flex flex-col md:flex-row md:justify-around flex-1 w-full gap-10"
					id="footerAside"
				>
					<FooterCard
						title="Servicios"
						items={[
							"Documentación CAD",
							"Modelado BIM",
							"Migración CAD a BIM",
							"Ingeniería integral",
						]}
					/>
					<FooterCard
						title="Navegación"
						items={["Inicio", "Servicios", "Proceso", "Nosotros", "Contacto"]}
						anchors={[
							"#home",
							"#services",
							"#process",
							"#about-us",
							"#contact",
						]}
					/>
					<FooterCard
						title="Contacto"
						icons={[<MailIcon />, <LocationIcon />, <CallIcon />]}
						items={["contacto@svlsoluciones.com.ar", "Pergamino, Argentina", "+54 2477 46-8901"]}
						anchors={[
							"mailto:contacto@svlsoluciones.com.ar",
							"https://www.google.com/maps/place/Pergamino,+Buenos+Aires+Province/@-33.8935656,-60.606629,13z/data=!3m1!4b1!4m6!3m5!1s0x95b84aad3ef60a31:0x481ac3277962e9c5!8m2!3d-33.8912831!4d-60.5745999!16zL20vMDcxbjUz?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
							"tel:+542477468901"
						]}
						targetBlank={[false, true]}
					/>
				</aside>
			</div>
			<div
				className="grid gap-5 absolute inset-0 place-content-center pointer-events-none"
				style={{
					gridTemplateColumns: `repeat(${Math.max(1, cols)}, ${boxSize}px)`,
					gridTemplateRows: `repeat(${Math.max(1, rows)}, ${boxSize}px)`,
				}}
			>
				{Array.from({ length: rows * cols }, (_, index) => (
					<div key={index} className="footerBox bg-main size-5" />
				))}
			</div>
		</footer>
	);
}

export default Footer;
