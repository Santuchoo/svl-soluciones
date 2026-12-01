import { useState } from "react";

export function useHomeDescription() {
  const phrases: string[] = [
    "Creamos lo que tu proyecto necesita para avanzar.",
    "Desarrollamos modelos BIM y documentación técnica.",
    "Digitalizamos instalaciones con precisión técnica.",
    "Brindamos soluciones integrales de ingeniería.",
    "Transformamos tus proyectos CAD en BIM."
  ];

  const [index, setIndex] = useState(0);

  const nextPhrase = () => {
    setIndex(prev => (prev + 1));
  };

  return {
    phrases,
    index,
    nextPhrase
  }
}