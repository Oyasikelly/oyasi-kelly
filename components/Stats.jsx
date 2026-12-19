"use client";
import CountUp from "react-countup";

const stats = [
	{ num: 4, suffix: "+", text: "Years of experience" },
	{ num: 90, suffix: "+", text: "Projects built" },
	{ num: 14, suffix: "", text: "Technologies mastered" },
	{ num: 1300, suffix: "+", text: "GitHub contributions" },
];

export default function Stats() {
	return (
		<section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
			<div className="container mx-auto">
				<div className="grid grid-cols-2  xl:flex xxl:flex-wrap  gap-6 max-w-[80vw] mx-auto xl:max-w-none">
					{stats.map((Item, index) => (
						<div
							key={index}
							className="flex-1 flex gap-4 items-center justify-center xl:justify-start">
							<CountUp
								end={Item.num}
								suffix={Item.suffix}
								separator=","
								duration={2.5}
								enableScrollSpy
								scrollSpyOnce
								className="text-4xl xl:text-6xl font-extrabold"
							/>
							<p
								className={`${
									Item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"
								} leading-snug text-white/80`}>
								{Item.text}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
