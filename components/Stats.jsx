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
				<div className="grid grid-cols-2 xl:flex gap-x-6 gap-y-10 max-w-[90vw] mx-auto xl:max-w-none">
					{stats.map((Item, index) => (
						<div
							key={index}
							className="flex-1 flex flex-col xl:flex-row gap-2 xl:gap-4 items-center justify-start text-center xl:text-left">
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
									Item.text.length < 15 ? "xl:max-w-[100px]" : "xl:max-w-[150px]"
								} text-sm xl:text-base leading-snug text-white/80`}>
								{Item.text}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
