//UTILITIES
const waitMs = (ms) => new Promise((res) => setTimeout(res, ms));

//NAV
const ul = document.querySelector(".menu__ul");
//const activeBubble = document.querySelector(".active-bubble")
const menuButton = document.getElementById("menu-button");

ul.addEventListener("click", (e) => {
	const li = e.target.closest("li");
	if (!li) return;

	ul.querySelectorAll(".menu__li").forEach((el) =>
		el.classList.remove("active"),
	);

	li.classList.add("active");

	setTimeout(() => {
		ul.classList.remove("open");
	}, 700);
	console.log("Clicked:", li);
});

menuButton.addEventListener("click", () => {
	ul.classList.toggle("open");
});

//HOME
const contactHomeBtn = document.querySelector(".contact-btn");

const add3DTilt = (el, { maxRotate = 10 } = {}) => {
	el.addEventListener("mousemove", (e) => {
		const rect = el.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;

		const centerX = rect.width / 2;
		const centerY = rect.height / 2;

		const rotateX = ((y - centerY) / centerY) * -maxRotate;
		const rotateY = ((x - centerX) / centerX) * maxRotate;

		el.style.transform = `
						perspective(600px)
						rotateX(${rotateX}deg)
						rotateY(${rotateY}deg)
				`;
	});

	el.addEventListener("mouseleave", () => {
		resetPosition(el);
	});
};

const resetPosition = (el) => {
	el.style.transform = `
						perspective(600px)
						rotateX(0deg)
						rotateY(0deg)
				`;
};

setInterval(() => {
	contactHomeBtn.classList.remove("glow");
	setTimeout(() => {
		contactHomeBtn.classList.add("glow");
	}, 100);
}, 7000);

add3DTilt(contactHomeBtn, { maxRotate: 12 });

//SERVICES
//Cad To Bim

const cryptographyAnimation = async (el, text) => {
	let result = "";
	const symbols = ["@", "$", "%", "!", "*", "&", "#"];
	el.classList.add("monospace");
	console.log(text);
	for (let symInd = 0; symInd < text.length; symInd++) {
		result += symbols[Math.floor(Math.random() * symbols.length)];
	}
	el.textContent = result;
	let elText = el.textContent;
	for (let chrIndex = 0; chrIndex < text.length; chrIndex++) {
		const chr = text[chrIndex];
		const arr = elText.split("");
		arr[chrIndex] = chr;
		const newStr = arr.join("");
		elText = newStr;
		el.textContent = newStr;

		await waitMs(30); // delay in ms
	}
	el.classList.add("update-animation");
	await waitMs(200);
	el.classList.remove("update-animation");
};

const getSceneProgress = () => {
	const scene = document.getElementById("services");
	const rect = scene.getBoundingClientRect();
	const vh = window.innerHeight;

	// start when scene hits top
	const start = vh;
	const end = -rect.height + vh;

	const progress = (rect.top - start) / (end - start);

	return Math.min(Math.max(progress, 0), 1);
};

const getPhaseProgress = (phaseIndex, totalPhases) => {
	const p = getSceneProgress();
	const size = 1 / totalPhases;

	return Math.min(Math.max((p - phaseIndex * size) / size, 0), 1);
};

const texts = [
	"Baja coordinación",
	"Gráficos sin relación",
	"Cambios manuales",
	"Sin base integrada",
];

const getTextIndex = (progress) => {
	return Math.min(texts.length - 1, Math.floor(progress * texts.length));
};

let currentIndex = -1;
let isAnimating = false;

window.addEventListener("scroll", async () => {
	console.log(getPhaseProgress(0, 3));
	const progress = getPhaseProgress(0, 3);
	const newIndex = getTextIndex(progress);

	if (newIndex !== currentIndex && !isAnimating) {
		currentIndex = newIndex;
		isAnimating = true;

		await cryptographyAnimation(
			document.querySelector(".label__text"),
			texts[newIndex],
		);

		isAnimating = false;
	}
});

const observer = new IntersectionObserver(
	(entries, obs) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("animate");
				obs.unobserve(entry.target);
			}
		});
	},
	{
		threshold: 0.6,
	},
);

let delay = 0;
document.querySelectorAll("#services .services-cad h2 > span").forEach((i) => {
	i.style.animationDelay = delay + "s";
	delay += 0.1;
});

observer.observe(document.querySelector("#services .cadtobim .glow"));
observer.observe(document.querySelector("#services .cadtobim .text-container"));
observer.observe(
	document.querySelector("#services .services-cad .svg-container"),
);
observer.observe(document.querySelector("#services .services-cad h2"));
observer.observe(document.querySelector("#services .services-cad .labels"));
