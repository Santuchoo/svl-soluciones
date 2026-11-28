import { useRef } from 'react'
import type { MouseEvent } from 'react'

export function use3DTilt<T extends HTMLElement>(maxRotate = 10) {
  const ref = useRef<T>(null)

  function handleMouseMove(e: MouseEvent<T>) {
    const el = ref.current
    if (!el) return;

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
  }

  function handleMouseLeave() {
    const el = ref.current
    if (!el) return;

    el.style.transform = `
      perspective(600px)
      rotateX(0deg)
      rotateY(0deg)
    `;
  }

  return { ref, handleMouseMove, handleMouseLeave };
}
