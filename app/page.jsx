// Components
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import Stats from "@/components/Stats";
import Statement from "@/components/Statement";
import FeaturedWork from "@/components/FeaturedWork";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Reveal from "@/components/motion/Reveal";

export default function Home() {
	return (
		<section className="h-full">
			<Hero />
			<TechMarquee />
			<Reveal>
				<Stats />
			</Reveal>
			<Statement />
			<FeaturedWork />
			<Reveal>
				<Resume />
			</Reveal>
			<Reveal>
				<Contact />
			</Reveal>
		</section>
	);
}
