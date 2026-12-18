import { useState } from "react";
import "./header.css";

interface MenuProps {
	activeItem: number;
	activeSection: string;
	handleBurgerMenuClick: () => void;
	handleMenuClick: (index: number) => void;
	menuOpen: boolean;
}

interface HeaderProps {
	activeSection: string;
}

const menuContent = [
	{ id: "home", icon: "home", text: "Inicio" },
	{ id: "services", icon: "build", text: "Servicios" },
	{ id: "process", icon: "autorenew", text: "Proceso" },
	{ id: "about-us", icon: "person_pin", text: "Nosotros" },
	{ id: "contact", icon: "chat", text: "Contacto" },
];

function Menu({ handleBurgerMenuClick, menuOpen, activeSection }: MenuProps) {
	return (
		<>
			<ul
				className={`menu__ul 
					max-md:rounded-none
					max-md:w-dvw
					max-md:absolute
					max-md:left-0
					max-md:top-25
					max-md:flex-col
					max-md:transition-opacity
					max-md:duration-300
					motion-reduce:transition-none 
				${menuOpen
						? "open max-md:opacity-100 max-md:pointer-events-auto"
						: "max-md:opacity-0 max-md:pointer-events-none"
					}
			`}>
				{menuContent.map((obj, index) => (
					<li
						key={index}
						className={`menu__li ${activeSection === obj.id ? "active" : ""}`}
						title={obj.text}
					>
						<a href={`#${obj.id}`} className="menu__a contact-btn">
							<span className="material-symbols-outlined a__icon inline-block xl:hidden 2xl:inline-block group-[.active]:inline-block">
								{obj.icon}
							</span>
							<span className="a__text inline-block md:hidden lg:group-[.active]:inline-block xl:inline-block">{obj.text}</span>
							<span className="material-symbols-outlined arrow sm:hidden">
								start
							</span>
						</a>
					</li>
				))}
				{/* <li className="menu__li active"><a href="#home" className="menu__a"><span className="material-symbols-outlined a__icon">home</span><span className="a__text">Inicio</span><span className="material-symbols-outlined arrow">start</span></a></li>
                  <li className="menu__li"><a href="#services" className="menu__a"><span className="material-symbols-outlined a__icon">build</span><span className="a__text">Servicios</span><span className="material-symbols-outlined arrow">start</span></a></li>
                  <li className="menu__li"><a href="#process" className="menu__a"><span className="material-symbols-outlined a__icon">autorenew</span><span className="a__text">Proceso</span><span className="material-symbols-outlined arrow">start</span></a></li>
                  <li className="menu__li"><a href="#about-us" className="menu__a"><span className="material-symbols-outlined a__icon">person_pin</span><span className="a__text">Nosotros</span><span className="material-symbols-outlined arrow">start</span></a></li>
                  <li className="menu__li"><a href="#contact" className="menu__a"><span className="material-symbols-outlined a__icon">chat</span><span className="a__text">Contacto</span><span className="material-symbols-outlined arrow">start</span></a></li> */}
			</ul>
			<button id="menu-button" onClick={handleBurgerMenuClick} className="flex md:hidden items-center justify-center">
				<span className="material-symbols-outlined">menu</span>
			</button>

			<div className="hover-bubble"></div>
			<div className="active-bubble"></div>
		</>
	);
}

export function Header({ activeSection }: HeaderProps) {
	const [activeItem, setActiveItem] = useState(0);
	const [menuOpen, setMenuOpen] = useState(false);

	function handleMenuClick(index: number) {
		setActiveItem(index);

		setTimeout(() => {
			setMenuOpen(false);
		}, 700);
	}

	function handleBurgerMenuClick() {
		setMenuOpen(!menuOpen);
	}

	return (
		<header id="header">
			<nav className="menu mx-[clamp(16px,calc(8vw-16px),131px)]">
				<a className="logo-container" href="#home">
					<img
						src="assets/img/logo.png"
						alt="Svl Soluciones logo"
						className="text-custom-white"
					/>
					<div className="text-container">
						<span>SVL</span>
						<span className="text-custom-white">simplemente soluciones.</span>
					</div>
				</a>

				<div className="navbar-container">
					<Menu
						activeItem={activeItem}
						menuOpen={menuOpen}
						handleMenuClick={handleMenuClick}
						handleBurgerMenuClick={handleBurgerMenuClick}
						activeSection={activeSection}
					/>
				</div>
			</nav>
		</header>
	);
}
