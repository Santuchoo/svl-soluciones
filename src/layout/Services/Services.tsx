import type { MouseEvent } from "react";
import { useState } from "react";
import "./services.css";

import { use3DTilt } from "../../hooks/use3DTilt.js";
import { useSectionView } from "../../hooks/useSectionView.js";
import type { SectionProps } from "../../types";

interface Position {
	x: number;
	y: number;
}

interface CharacteristicsProps {
	characteristics: string[];
	color: string;
	icon: string;
	position: Position | null;
	size: string;
}

interface CardProps {
	characteristics: string[];
	color: string;
	icon: string;
	img: string;
	size: string;
	title: string;
	description: string;
}

function Characteristics({
	characteristics,
	position,
	color,
	icon,
	size,
}: CharacteristicsProps) {
	return (
		<div
			className={`absolute pointer-events-none ${position ? "" : "hidden"} rounded-3xl p-3 ${color} no-hover:hidden`}
			style={position ? { left: position.x, top: position.y } : {}}
		>
			<ul className="flex flex-col w-max gap-2">
				{characteristics.map((it, indx) => {
					return (
						<li
							key={indx}
							className="
              flex-1 flex justify-center items-center gap-2
              py-2 px-6 w-full
              bg-white/20 rounded-full"
						>
							<img src={icon} alt="Icon" className={`${size} flex-1`} />
							<span className="flex-4 text-nowrap">{it}</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

function Card({
	title,
	characteristics,
	description,
	img,
	color,
	icon,
	size,
}: CardProps) {
	const [hover, setHover] = useState(false);
	const [position, setPosition] = useState<Position | null>(null);

	const {
		ref,
		handleMouseMove,
		handleMouseLeave: handle3dLeave,
	} = use3DTilt<HTMLDivElement>(3);

	function handleMove(e: MouseEvent<HTMLDivElement>) {
		if (!hover) return;

		const rect = ref.current?.getBoundingClientRect();
		if (!rect) return;
		setPosition({
			x: e.clientX - rect.left,
			y: e.clientY - rect.top,
		});
		handleMouseMove(e);
	}

	function handleMouseEnter() {
		if (!window.matchMedia("(hover: hover)").matches) return; // Disable effects if complex hover is not available
		setHover(true);
	}

	function handleMouseLeave() {
		setHover(false);
		setPosition(null);
		handle3dLeave();
	}

	return (
		<article className="animation-from-bottom-to-top text-custom-white cursor-none no-hover:cursor-auto relative w-full max-w-100 min-w-0">
			<div
				ref={ref}
				className="card no-hover:transform-none! relative rounded-3xl min-h-150 w-full p-2 flex flex-col gap-2 transition-transform ease-in-out not-hover:duration-500 hover:duration-75 transform-3d"
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
				onMouseMove={handleMove}
			>
				<div className="img-container flex items-center justify-center">
					<img src={img} className="object-cover max-h-140" alt={`${title} image`} />
					<div className="absolute bottom-0 left-0 bg-linear-to-t from-black/80 to-transparent w-full h-100 z-10 rounded-3xl" />
				</div>

				<div className="absolute bottom-0 left-0 px-3 z-20 mb-3">
					<header className="z-20">
						<h2 className="text-left text-6xl no-hover:text-5xl">{title}</h2>
						<p className="opacity-70 mt-2 no-hover:text-sm ">{description}</p>
					</header>

					<footer className="hidden no-hover:flex mt-3">
						<ul className="flex flex-col text-sm font-normal opacity-80">
							{characteristics.map((it, indx) => (
								<li key={indx} className="flex gap-2 items-center">
									<img src={icon} alt="Icon" className="size-4 shrink-0" />
									<span>{it}</span>
								</li>
							))}
						</ul>
					</footer>
				</div>
			</div>
			<Characteristics
				size={size}
				icon={icon}
				characteristics={characteristics}
				position={position}
				color={color}
			/>
		</article>
	);
}

export function Services({ setActiveSection }: SectionProps) {
	const ref = useSectionView("services", setActiveSection);

	return (
		<section
			id="services"
			className="
        min-h-dvh w-full
        flex items-center justify-center xl:gap-60 gap-25 flex-col xl:flex-row
        p-5" // gap-20 if the p is present
			ref={ref}
		>
			<Card
				title="CAD"
				characteristics={[
					"Baja coordinación",
					"Gráficos sin relación",
					"Cambios manuales",
					"Sin base integrada",
				]}
				img="assets/svg/plantaCad.svg"
				icon="assets/svg/x_icon.svg"
				color="bg-red-900/70 border border-red-500"
				size="size-8"
				description="Diseño y documentación técnica de precisión para materializar tus proyectos de ingeniería."
			/>
			{/* <p className="animation-from-bottom-to-top text-5xl text-custom-white/70">
				TO
			</p> */}
			<Card
				title="BIM"
				characteristics={[
					"Modelado inteligente",
					"Coordinación automática",
					"Cambios en tiempo real",
					"Trabajo interdisciplinario",
				]}
				icon="assets/svg/checkIcon.svg"
				color="bg-green-900/70 border border-green-500"
				size="size-5"
				img="assets/img/bim.png"
				description="Modelado digital inteligente para integrar, coordinar y optimizar tus proyectos de ingeniería."
			/>
		</section>
	);
}
