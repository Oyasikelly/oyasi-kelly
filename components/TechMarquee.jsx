import { FaReact, FaFigma, FaNodeJs, FaJs } from "react-icons/fa";
import {
	SiSupabase,
	SiTailwindcss,
	SiNextdotjs,
	SiShopify,
	SiPostgresql,
	SiPrisma,
	SiTypescript,
	SiElectron,
} from "react-icons/si";

const TECH = [
	{ icon: SiNextdotjs, name: "Next.js" },
	{ icon: FaReact, name: "React" },
	{ icon: SiTypescript, name: "TypeScript" },
	{ icon: FaJs, name: "JavaScript" },
	{ icon: FaNodeJs, name: "Node.js" },
	{ icon: SiElectron, name: "Electron" },
	{ icon: SiPostgresql, name: "PostgreSQL" },
	{ icon: SiPrisma, name: "Prisma" },
	{ icon: SiSupabase, name: "Supabase" },
	{ icon: SiTailwindcss, name: "Tailwind CSS" },
	{ icon: SiShopify, name: "Shopify" },
	{ icon: FaFigma, name: "Figma" },
];

// Endless strip of the tech stack. The list is rendered twice and shifted by -50%
// so the loop is seamless; it pauses on hover and stops for reduced-motion users.
export default function TechMarquee() {
	return (
		<section
			aria-label="Technologies I work with"
			className="relative py-10 xl:py-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
			<div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
				{[0, 1].map((copy) => (
					<ul
						key={copy}
						aria-hidden={copy === 1}
						className="flex shrink-0 items-center gap-12 pr-12">
						{TECH.map(({ icon: Icon, name }) => (
							<li
								key={name}
								className="group flex items-center gap-3 text-2xl xl:text-3xl text-white/40 hover:text-accent transition-colors duration-300">
								<Icon className="text-3xl xl:text-4xl" />
								<span className="text-base xl:text-lg whitespace-nowrap">
									{name}
								</span>
							</li>
						))}
					</ul>
				))}
			</div>
		</section>
	);
}
