import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { useSectionView } from "../../hooks/useSectionView.js";
import type { SectionProps } from "../../types.js";
import "./process.css";

interface PhaseData {
	color: string;
	mobileColor: string;
	img: string;
	text: string;
	videoUrl: string;
	phase: string;
	description: string;
}

interface PhaseProps {
	data: PhaseData;
	hovered?: boolean;
	index: number;
}

interface PhasesGroupProps {
	data: PhaseData[];
	hovered: boolean;
	setHovered: Dispatch<SetStateAction<boolean>>;
}

const dataBIM = [
	{
		text: "FJD Trion Model",
		videoUrl: "assets/videos/fjd_trion_model_finished_optimized.mp4",
		color: "hover:before:bg-[#ffad01]/10 no-hover:before:bg-[#ffad01]/10",
		mobileColor: "bg-[#ffad01]/20",
		img: "assets/svg/fjd-trion-model.svg",
		phase: "Relevamiento",
		description: "Capturamos la información del entorno existente.",
	},
	{
		text: "Recap pro",
		videoUrl: "assets/videos/recap_finished_optimized.mp4",
		color: "hover:before:bg-[#a80c7d]/10 no-hover:before:bg-[#a80c7d]/10",
		mobileColor: "bg-[#a80c7d]/20",
		img: "assets/svg/recap-pro.svg",
		phase: "Procesamiento",
		description: "Transformamos los datos en información utilizable.",
	},
	{
		text: "Revit",
		videoUrl: "assets/videos/revit_finished_optimized.mp4",
		color: "hover:before:bg-[#196bff]/20 no-hover:before:bg-[#196bff]/20",
		mobileColor: "bg-[#196bff]/20",
		img: "assets/svg/revit.svg",
		phase: "Modelado",
		description: "Construimos una representación digital del proyecto.",
	},
	{
		text: "Navisworks",
		videoUrl: "assets/videos/navisworks_finished_optimized.mp4",
		color: "hover:before:bg-[#196bff]/20 no-hover:before:bg-[#196bff]/20",
		mobileColor: "bg-[#196bff]/20",
		img: "assets/svg/navisworks.svg",
		phase: "Validación",
		description: "Verificamos la geometría y coordinamos la información.",
	},
];

const dataCADToBIM = [
	{
		text: "Autocad",
		videoUrl: "assets/videos/autocad_finished_optimized.mp4",
		color: "hover:before:bg-[#e51050]/20 no-hover:before:bg-[#e51050]/20",
		mobileColor: "bg-[#e51050]/20",
		img: "assets/svg/cad-logo.svg",
		phase: "Análisis",
		description: "Analizamos la documentación existente.",
	},
	{
		text: "Revit",
		videoUrl: "assets/videos/revit_finished_optimized.mp4",
		color: "hover:before:bg-[#196bff]/20 no-hover:before:bg-[#196bff]/20",
		mobileColor: "bg-[#196bff]/20",
		img: "assets/svg/revit.svg",
		phase: "Modelado",
		description: "Convertimos planos 2D en modelos BIM.",
	},
];

function DesktopPhase({ data, index, hovered: sectionHovered }: PhaseProps) {
	const [hovered, setHovered] = useState(false);

	function handleMouseEnter() {
		setHovered(true);
	}

	function handleMouseLeave() {
		setHovered(false);
	}

	return (
		<article
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			className={`
				phase animation-from-bottom-to-top
				relative rounded-3xl text-custom-white
				flex items-center shrink 2xl:self-stretch no-hover:self-center
				w-max max-w-full

				before:content-[''] before:absolute
				before:inset-y-0 before:left-[-2%] before:m-auto
				before:w-[90%] before:h-[90%]
				before:z-[-1] before:rounded-3xl
				before:bg-transparent before:opacity-0
				before:transition-all before:duration-450

				hover:before:w-[104%] hover:before:h-[110%]
				hover:before:opacity-100

				no-hover:before:w-[104%]
				no-hover:before:h-[110%]
				no-hover:before:opacity-100
				no-hover:before:transition-none
				no-hover:animate-none

				${data.color}
			`}
		>
			<aside className="max-w-100 h-50 rounded-3xl relative">
				<video
					src={data.videoUrl}
					className="size-full rounded-3xl overflow-hidden object-cover"
					autoPlay
					loop
					muted
				/>

				<div
					className={`
						absolute top-0 rounded-3xl size-full
						${!hovered && sectionHovered ? "bg-black/70" : hovered ? "" : "bg-black/40"}
						transition-colors duration-450
						no-hover:bg-transparent
						no-hover:transition-none
					`}
				>
					<p
						className={`
							flex size-full justify-center items-center text-8xl
							${!hovered && sectionHovered ? "opacity-30" : hovered ? "opacity-0" : "opacity-70"}
							transition-opacity duration-450
							no-hover:opacity-0
							no-hover:transition-none
						`}
					>
						{index + 1}
					</p>
				</div>
			</aside>

			<div>
				<header
					className={`
						flex gap-5 items-center overflow-hidden shrink-0
						transition-[width] duration-200 delay-200 ease-in-out
						${hovered ? "w-max" : "w-0"}
						ml-5 mb-2
						no-hover:w-max no-hover:transition-none
					`}
				>
					<h3 className="text-2xl">{data.phase}</h3>
				</header>

				<main
					className={`
						flex gap-5 items-center overflow-hidden shrink-0
						transition-[width] duration-500 ease-in-out
						${hovered ? "w-max" : "w-0"}
						no-hover:w-max no-hover:transition-none
					`}
				>
					<img src={data.img} alt={`${data.text} image`} className="size-20 max-w-none ml-5" />
					<h2 className="text-4xl text-nowrap mr-5">{data.text}</h2>
				</main>

				<footer>
					<p
						className={`
							flex gap-5 items-center overflow-hidden shrink-0
							transition-[width] duration-500 ease-in-out
							${hovered ? "w-max" : "w-0"}
							text-nowrap ml-5 mt-5 opacity-60
							no-hover:w-max no-hover:transition-none
						`}
					>
						{data.description}
					</p>
				</footer>
			</div>
		</article>
	);
}

function MobilePhase({ data, index }: PhaseProps) {
	return (
		<article className={`rounded-3xl flex flex-col items-center gap-5 ${data.mobileColor} shrink animation-from-bottom-to-top`}>
			<video
				src={data.videoUrl}
				className="size-full rounded-3xl overflow-hidden object-cover pointer-events-none"
				autoPlay
				loop
				muted
				playsInline
				disablePictureInPicture
				disableRemotePlayback
			/>
			<main className="px-4 self-start">
				<div className="flex gap-5 flex-wrap items-center">
					<header className="flex items-center">
						<h3 className="text-custom-white text-[clamp(1.5rem,4vw,2.5rem)] text-nowrap">{index + 1}. {data.phase}</h3>
					</header>
					<main className="flex items-center gap-[clamp(0.5rem,2vw,1.25rem)] shrink-2">
						<img src={data.img} alt={`${data.text} image`} className="size-[clamp(2rem,6vw,4.5rem)] max-w-none m-0 rounded-full" />
						<h3 className="text-[clamp(1.25rem,3vw,1.875rem)] text-custom-white">{data.text}</h3>
					</main>
				</div>
				<footer className="mt-2 mb-5">
					<p className="text-custom-white opacity-40 text-[clamp(1rem,2.5vw,1.25rem)]">{data.description}</p>
				</footer>
			</main>
		</article>
	)
}

function Phase({ data, index, hovered: sectionHovered }: PhaseProps) {

	return (
		<>
			<div className="lg:contents hidden max-w-dvw">
				<DesktopPhase data={data} index={index} hovered={sectionHovered} />
			</div>

			<div className="lg:hidden flex">
				<MobilePhase data={data} index={index} />
			</div>
		</>
	);
}

function PhasesGroup({ data, hovered, setHovered }: PhasesGroupProps) {
	return (
		<div
			className="
        w-full self-center
        flex justify-start no-hover:pl-0 2xl:pl-25 items-center gap-12 no-hover:gap-12 2xl:gap-6
        flex-col no-hover:flex-col 2xl:flex-row
        select-none
      "
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
		>
			{data.map((obj, idx) => {
				return <Phase key={idx} data={obj} index={idx} hovered={hovered} />;
			})}
		</div>
	);
}

export function Process({ setActiveSection }: SectionProps) {
	const ref = useSectionView("process", setActiveSection);
	const [hovered, setHovered] = useState(false);

	return (
		<section
			id="process"
			ref={ref}
			className="
        min-h-dvh mx-4 mt-20
        flex flex-col justify-center items-center
        no-hover:text-center
      "
		>
			<h2 className="animation-from-bottom-to-top flex text-custom-white/95 text-[clamp(3rem,8vw,8rem)] no-hover:self-center 2xl:self-start 2xl:ml-25 no-hover:ml-0 my-10">
				SCAN to BIM
			</h2>
			<PhasesGroup data={dataBIM} hovered={hovered} setHovered={setHovered} />

			<h2 className="animation-from-bottom-to-top flex text-custom-white text-[clamp(3rem,8vw,8rem)] no-hover:self-center 2xl:self-start 2xl:ml-25 no-hover:ml-0 mt-40 mb-10">
				CAD to BIM
			</h2>
			<PhasesGroup
				data={dataCADToBIM}
				hovered={hovered}
				setHovered={setHovered}
			/>
		</section>
	);
}
