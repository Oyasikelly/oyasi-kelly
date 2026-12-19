"use client";
import { useEffect } from "react";
import {
	motion,
	useMotionValue,
	useSpring,
	useMotionTemplate,
	useReducedMotion,
} from "framer-motion";

// Soft accent spotlight that trails the mouse on desktop (hidden on touch devices)
export default function CursorGlow() {
	const reduce = useReducedMotion();
	const x = useMotionValue(-500);
	const y = useMotionValue(-500);
	const sx = useSpring(x, { stiffness: 150, damping: 25 });
	const sy = useSpring(y, { stiffness: 150, damping: 25 });
	const background = useMotionTemplate`radial-gradient(500px circle at ${sx}px ${sy}px, rgb(var(--accent) / 0.08), transparent 70%)`;

	useEffect(() => {
		if (reduce) return;
		const move = (e) => {
			x.set(e.clientX);
			y.set(e.clientY);
		};
		window.addEventListener("pointermove", move, { passive: true });
		return () => window.removeEventListener("pointermove", move);
	}, [reduce, x, y]);

	if (reduce) return null;

	return (
		<motion.div
			aria-hidden="true"
			style={{ background }}
			className="pointer-events-none fixed inset-0 z-[1] hidden xl:block"
		/>
	);
}
