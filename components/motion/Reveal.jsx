"use client";
import { motion, useReducedMotion } from "framer-motion";

// Fades and lifts its children into place the first time they scroll into view
export default function Reveal({
	children,
	delay = 0,
	y = 40,
	className = "",
	as = "div",
}) {
	const reduce = useReducedMotion();
	const Tag = motion[as];

	return (
		<Tag
			className={className}
			initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
			whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
			viewport={{ once: true, margin: "-80px" }}
			transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
			{children}
		</Tag>
	);
}
