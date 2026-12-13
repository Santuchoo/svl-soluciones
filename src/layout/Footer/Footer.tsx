import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Footer() {
	const footerRef = useRef<HTMLElement>(null);
	const [cols, setCols] = useState(0);

	const rows = 6;
	const boxSize = 20;
	const gap = 20;

	useEffect(() => {
		const footer = footerRef.current;

		if (!footer) return;

		const observer = new ResizeObserver(([entry]) => {
			const width = entry.contentRect.width;

			setCols(Math.floor((width + gap) / (boxSize + gap)));
		});

		observer.observe(footer);

		return () => observer.disconnect();
	}, []);

	useGSAP(
		() => {
			if (!cols) return;

			gsap.to(".footerBox", {
				scale: 0.1,
				ease: "bounce.out",
				scrollTrigger: {
					trigger: footerRef.current,
				},
				stagger: {
					from: "random",
					amount: 1,
				},
			});
		},
		{
			scope: footerRef,
			dependencies: [cols],
			revertOnUpdate: true,
		},
	);

	return (
		<footer ref={footerRef} className="flex justify-center overflow-hidden">
			<div
				className="grid grid-rows-4 w-fit gap-5"
				style={{
					gridTemplateColumns: `repeat(${Math.max(1, cols)}, ${boxSize}px)`,
				}}
			>
				{Array.from({ length: rows * cols }, (_, index) => (
					<div key={index} className="footerBox bg-green-500 size-5" />
				))}
			</div>
		</footer>
	);
}

export default Footer;
