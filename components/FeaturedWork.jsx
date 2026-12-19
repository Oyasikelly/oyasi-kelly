"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
	motion,
	useScroll,
	useTransform,
	useSpring,
	useMotionValueEvent,
} from "framer-motion";
import { BsArrowUpRight, BsArrowRight } from "react-icons/bs";
import { projects } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";

const FEATURED = projects.slice(0, 5);

function ProjectCard({ project, className = "" }) {
	return (
		<article
			className={`group relative flex flex-col rounded-2xl border border-white/10 bg-surface-2 overflow-hidden hover:border-accent/60 transition-colors duration-500 ${className}`}>
			<div className="relative aspect-[16/10] overflow-hidden">
				<Image
					src={project.image}
					alt={`Screenshot of ${project.title}`}
					fill
					sizes="(min-width: 1200px) 560px, 100vw"
					className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-surface-2 via-transparent to-transparent" />
			</div>
			<div className="flex flex-col gap-3 p-6 xl:p-8 flex-1">
				<div className="flex items-center justify-between gap-4">
					<p className="text-xs uppercase tracking-[0.2em] text-accent">
						{project.category}
					</p>
					<span className="text-4xl font-extrabold leading-none text-transparent text-outline group-hover:text-outline-hover transition-all duration-500">
						{project.num}
					</span>
				</div>
				<h3 className="text-2xl xl:text-3xl font-bold">{project.title}</h3>
				<p className="text-white/60 text-sm leading-relaxed line-clamp-3">
					{project.description}
				</p>
				<ul className="flex flex-wrap gap-2 mt-1">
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
						className="mt-auto pt-3 inline-flex items-center gap-2 text-accent font-medium w-fit hover:gap-3 transition-all">
						Visit live site <BsArrowUpRight />
						<span className="sr-only"> for {project.title}</span>
					</a>
				)}
			</div>
		</article>
	);
}

function AllWorkCard({ className = "" }) {
	return (
		<Link
			href="/work"
			className={`group flex flex-col items-center justify-center gap-6 rounded-2xl border border-dashed border-accent/40 text-center p-10 hover:bg-accent/5 transition-colors ${className}`}>
			<span className="w-20 h-20 rounded-full bg-accent text-primary text-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-[-45deg] transition-transform duration-500">
				<BsArrowRight />
			</span>
			<span className="text-2xl font-bold">See all projects</span>
			<span className="text-white/60 text-sm">
				{projects.length} projects, from client sites to full products
			</span>
		</Link>
	);
}

// Desktop: the section pins to the viewport and vertical scroll drives the card track sideways
function PinnedTrack() {
	const sectionRef = useRef(null);
	const trackRef = useRef(null);
	const [distance, setDistance] = useState(0);
	const [active, setActive] = useState(1);

	useEffect(() => {
		const measure = () => {
			if (!trackRef.current) return;
			setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(trackRef.current);
		window.addEventListener("resize", measure);
		return () => {
			ro.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, []);

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end end"],
	});
	const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
	const x = useTransform(smooth, [0, 1], [0, -distance]);
	const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

	useMotionValueEvent(scrollYProgress, "change", (v) => {
		setActive(Math.min(FEATURED.length, Math.floor(v * FEATURED.length) + 1));
	});

	return (
		<section
			ref={sectionRef}
			aria-label="Featured work"
			style={{ height: `calc(100vh + ${distance}px)` }}
			className="relative hidden xl:block">
			<div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
				<div className="container mx-auto flex items-end justify-between mb-10">
					<div>
						<p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
							Selected work
						</p>
						<h2 className="h2">Things I&apos;ve shipped</h2>
					</div>
					<div className="flex items-center gap-4 text-white/60 tabular-nums">
						<span className="text-accent text-xl font-bold">
							{String(active).padStart(2, "0")}
						</span>
						<span className="relative w-40 h-[2px] bg-white/10 overflow-hidden rounded">
							<motion.span
								style={{ width: bar }}
								className="absolute inset-y-0 left-0 bg-accent"
							/>
						</span>
						<span>{String(FEATURED.length).padStart(2, "0")}</span>
					</div>
				</div>
				<motion.div
					ref={trackRef}
					style={{ x }}
					className="flex gap-8 w-max pl-[max(2rem,calc((100vw-1200px)/2+15px))] pr-24">
					{FEATURED.map((p) => (
						<ProjectCard key={p.title} project={p} className="w-[560px]" />
					))}
					<AllWorkCard className="w-[380px]" />
				</motion.div>
			</div>
		</section>
	);
}

// Mobile and tablet: a simple stack of cards that reveal as they scroll in
function StackedCards() {
	return (
		<section aria-label="Featured work" className="xl:hidden container mx-auto py-16">
			<p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
				Selected work
			</p>
			<h2 className="h2 mb-10">Things I&apos;ve shipped</h2>
			<div className="grid gap-8 md:grid-cols-2">
				{FEATURED.map((p, i) => (
					<Reveal key={p.title} delay={(i % 2) * 0.1}>
						<ProjectCard project={p} className="h-full" />
					</Reveal>
				))}
				<Reveal>
					<AllWorkCard className="h-full min-h-[260px]" />
				</Reveal>
			</div>
		</section>
	);
}

export default function FeaturedWork() {
	return (
		<>
			<PinnedTrack />
			<StackedCards />
		</>
	);
}
