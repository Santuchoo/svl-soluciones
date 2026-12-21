import type { Dispatch, SetStateAction } from "react";

export type SetActiveSection = Dispatch<SetStateAction<string>>;

export interface SectionProps {
	setActiveSection: SetActiveSection;
}

export type HexColor = `#${string}`