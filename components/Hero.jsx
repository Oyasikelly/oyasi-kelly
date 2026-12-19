"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import Socials from "@/components/Socials";
import Photo from "@/components/Photo";

const ROLES = [
	"Full-Stack Developer",
	"Electrical & Electronic Engineer",
	"Web · Mobile · Desktop Apps",
];

// The page-load overlay clears at about 1.4s, so the hero starts animating just before
const START = 1.2;
const ease = [0.22, 1, 0.36, 1];

const item = (i) => ({
	initial: { opacity: 0, y: 30 },
	animate: {
		opacity: 1,
		y: 0,
		transition: { delay: START + i * 0.12, duration: 0.8, ease },
	},
});

function RotatingRole() {
	const [index, setIndex] = useState(0);
	const reduce = useReducedMotion();

	useEffect(() => {
		const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2800);
		return () => clearInterval(id);
	}, []);

	return (
		<span className="relative inline-flex h-[1.6em] overflow-hidden align-bottom">
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={ROLES[index]}
					initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
					transition={{ duration: 0.5, ease }}
					className="text-accent whitespace-nowrap">
					{ROLES[index]}
				</motion.span>
			</AnimatePresence>
		</span>
	);
}

export default function Hero() {
	const reduce = useReducedMotion();
	const anim = (i) => (reduce ? {} : item(i));

	return (
		<div className="container mx-auto h-full">
			<div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
				{/* text */}
				<div className="flex flex-col text-center xl:text-left order-2 xl:order-none">
					<motion.div
						{...anim(0)}
						className="self-center xl:self-start mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1 text-sm text-white/80">
						<span className="relative flex h-2 w-2">
							<span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
						</span>
						Available for work
					</motion.div>

					<motion.span {...anim(1)} className="text-md xl:text-xl">
						<RotatingRole />
					</motion.span>

					<motion.h1 {...anim(2)} className="h2 xl:h1">
						Hello I&apos;m <br />
						<span className="text-accent">Oyasi Kelly</span>
					</motion.h1>

					<motion.p
						{...anim(3)}
						className="self-center xl:self-start max-w-[80%] mt-4 mb-9 text-white/80">
						I build fast, reliable web, mobile and desktop apps, and I bring a
						First Class engineer&apos;s rigour to every one of them.
					</motion.p>

					{/* btn and socials */}
					<motion.div
						{...anim(4)}
						className="flex flex-col xl:flex-row items-center gap-8">
						<Button
							asChild
							variant="outline"
							size="md"
							className="uppercase flex items-center gap-2">
							<a href="/oyasi_kelly_CV.pdf" download="Oyasi_Kelly_CV.pdf">
								<span>Download CV</span>
								<FiDownload className="text-xl" />
							</a>
						</Button>
						<div className="mb-8 xl:mb-0 flex flex-col justify-center items-center">
							<Socials
								containerStyles="max-w-[60%] xl:max-w-full flex flex-wrap justify-center xl:flex-nowrap gap-6 xl:flex"
								iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:-translate-y-1 transition-all duration-300"
							/>
						</div>
					</motion.div>
				</div>
				{/* Photo */}
				<div className="order-1 xl:order-none mb-8 xl:mb-0">
					<Photo />
				</div>
			</div>
		</div>
	);
}
