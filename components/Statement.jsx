"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TEXT =
	"I'm an engineer who writes software. I turn ideas into products people actually use, from a study platform for university students to websites for nonprofits across two continents.";

// Words to highlight in the accent colour once they light up
const HIGHLIGHT = new Set(["engineer", "software.", "products", "students", "nonprofits"]);

function Word({ children, progress, range }) {
	const opacity = useTransform(progress, range, [0.15, 1]);
	const y = useTransform(progress, range, [8, 0]);
	const accent = HIGHLIGHT.has(children);
	return (
		<span aria-hidden="true" className="relative mr-[0.28em] mt-2 inline-block">
			<motion.span
				style={{ opacity, y }}
				className={accent ? "text-accent" : "text-white"}>
				{children}
			</motion.span>
		</span>
	);
}

// Each word fades in as its share of the section's scroll progress passes
export default function Statement() {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start 0.85", "end 0.45"],
	});
	const words = TEXT.split(" ");

	return (
		<section className="container mx-auto px-6 xl:px-0 py-24 xl:py-40">
			<p className="text-sm uppercase tracking-[0.3em] text-accent mb-8">
				About me
			</p>
			<p
				ref={ref}
				className="flex flex-wrap text-[28px] leading-[1.25] xl:text-[56px] font-semibold max-w-[1100px]">
				<span className="sr-only">{TEXT}</span>
				{words.map((word, i) => {
					const start = i / words.length;
					const end = start + 1 / words.length;
					return (
						<Word key={i} progress={scrollYProgress} range={[start, end]}>
							{word}
						</Word>
					);
				})}
			</p>
		</section>
	);
}
