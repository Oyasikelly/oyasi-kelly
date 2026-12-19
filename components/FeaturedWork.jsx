"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
	motion,
	useScroll,
	useTransform,
	useReducedMotion,
} from "framer-motion";
import { BsArrowUpRight, BsArrowRight } from "react-icons/bs";
import { projects } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";

const FEATURED = projects.slice(0, 5);

// One project card. It sticks near the top of the screen; as later cards slide over it,
// it scales down slightly and dims so the pile reads as a stack.
function StackCard({ project, index, total, progress }) {
	const reduce = useReducedMotion();
	const start = index / total;
	const targetScale = 1 - (total - index) * 0.04;
	const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : targetScale]);
	const dim = useTransform(progress, [start, start + 1 / total], [0, reduce ? 0 : 0.35]);

	return (
		<div
			className="sticky flex justify-center"
			style={{ top: `calc(12vh + ${index * 22}px)` }}>
			<motion.article
				style={{ scale, transformOrigin: "top center" }}
				className="stack-card group relative w-full h-[min(78vh,620px)] xl:h-[min(72vh,560px)] mb-[8vh] grid grid-rows-[42%_1fr] md:grid-rows-1 md:grid-cols-[1.15fr_1fr] rounded-3xl border border-white/10 bg-surface-2 overflow-hidden shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)]">
				{/* screenshot */}
				<div className="relative overflow-hidden">
					<Image
						src={project.image}
						alt={`Screenshot of ${project.title}`}
						fill
						sizes="(min-width: 768px) 55vw, 100vw"
						className="object-cover object-left-top md:object-top transition-transform duration-700 group-hover:scale-105"
					/>
				</div>

				{/* details */}
				<div className="flex flex-col gap-3 xl:gap-4 p-6 xl:p-10 min-h-0">
					<div className="flex items-center justify-between gap-4">
						<p className="text-xs uppercase tracking-[0.2em] text-accent">
							{project.category}
						</p>
						<span className="text-4xl xl:text-6xl font-extrabold leading-none text-transparent text-outline group-hover:text-outline-hover transition-all duration-500">
							{project.num}
						</span>
					</div>
					<h3 className="text-2xl xl:text-4xl font-bold">{project.title}</h3>
					<p className="text-white/60 text-sm xl:text-base leading-relaxed line-clamp-3 xl:line-clamp-4">
						{project.description}
					</p>
					<ul className="flex flex-wrap gap-2">
						{project.stack.map((s) => (
							<li
								key={s.name}
								className="text-xs rounded-full border border-white/10 px-3 py-1 text-white/70">
								{s.name}
							</li>
						))}
					</ul>
					{project.live && (
						<a
							href={project.live}
							target="_blank"
							rel="noopener noreferrer"
							className="mt-auto inline-flex items-center gap-2 text-accent font-medium w-fit hover:gap-3 transition-all">
							Visit live site <BsArrowUpRight />
							<span className="sr-only"> for {project.title}</span>
						</a>
					)}
				</div>

				{/* darkens the card as the next one covers it */}
				<motion.div
					aria-hidden="true"
					style={{ opacity: dim }}
					className="pointer-events-none absolute inset-0 bg-primary"
				/>
			</motion.article>
		</div>
	);
}

export default function FeaturedWork() {
	const stackRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: stackRef,
		offset: ["start start", "end end"],
	});

	return (
		<section aria-label="Featured work" className="container mx-auto px-6 xl:px-0 py-16 xl:py-24">
			<Reveal>
				<p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
					Selected work
				</p>
				<h2 className="h2 mb-10 xl:mb-14">Things I&apos;ve shipped</h2>
			</Reveal>

			<div ref={stackRef} className="relative">
				{FEATURED.map((p, i) => (
					<StackCard
						key={p.title}
						project={p}
						index={i}
						total={FEATURED.length}
						progress={scrollYProgress}
					/>
				))}
			</div>

			<Reveal>
				<Link
					href="/work"
					className="group mt-4 flex flex-col md:flex-row items-center justify-center gap-6 rounded-3xl border border-dashed border-accent/40 p-10 text-center md:text-left hover:bg-accent/5 transition-colors">
					<span className="w-16 h-16 rounded-full bg-accent text-primary text-2xl flex items-center justify-center group-hover:rotate-[-45deg] transition-transform duration-500">
						<BsArrowRight />
					</span>
					<span>
						<span className="block text-2xl font-bold">See all projects</span>
						<span className="text-white/60 text-sm">
							{projects.length} projects, from client sites to full products
						</span>
					</span>
				</Link>
			</Reveal>
		</section>
	);
}
