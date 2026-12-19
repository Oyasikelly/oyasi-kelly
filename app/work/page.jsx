"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

import Image from "next/image";
import { projects } from "@/data/projects";


// components
import WorkSliderBtns from "@/components/WorkSliderBtns";
export default function Works() {
	const [project, setProject] = useState(projects[0]);

	function handleSlideChange(swiper) {
		// get curren slide index
		const currentIndex = swiper.activeIndex;
		// update project state based on current slide index
		setProject(projects[currentIndex]);
	}

	return (
		<motion.section
			initial={{ opacity: 0 }}
			animate={{
				opacity: 1,
				transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
			}}
			className="min-h-[80vh] flex flex-col justify-center px-10 py-12 xl:px-0">
			<div className="container mx-auto">
				<div className="flex flex-col xl:flex-row xl:gap-[30px]">
					<div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
						<div className="flex flex-col gap-[30px] h-[50%]">
							{/* outline numbers */}
							<div className="text-5xl xl:text-8xl leading-none font-extrabold text-transparent text-outline">
								{project.num}
							</div>
							{/* project category */}
							<h2 className="text-[32px] xl:text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize">
								{project.category} project
							</h2>
							<h3 className="text-[25px] xl:text-[30px] font-bold leading-none text-accent group-hover:text-accent transition-all duration-500 capitalize">
								{project.title}
							</h3>
							<p className="text-white/60 ">{project.description}</p>
							{/* stack */}
							<ul className="flex gap-4 flex-wrap">
								{project.stack.map((item, index) => (
									<li
										key={index}
										className="text-xl text-accent">
										{item.name}
										{index !== project.stack.length - 1 && ","}
									</li>
								))}
							</ul>

							{/* border */}
							<div className="border border-white/20"></div>
							{/* buttons */}
							<div className="flex items-center gap-4">
								{/* Live project button */}
								<TooltipProvider delayDuration={100}>
									{project.live && (
										<Tooltip>
											<TooltipTrigger asChild>
												<a
													href={project.live}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`Open ${project.title} live site`}
													className="w-[50px] h-[50px] xl:w-[70px] xl:h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
													<BsArrowUpRight className="text-white text-2xl xl:text-3xl group-hover:text-accent" />
												</a>
											</TooltipTrigger>
											<TooltipContent>
												<p>Live project</p>
											</TooltipContent>
										</Tooltip>
									)}
									{/* GitHub project button (hidden for private/client repos) */}
									{project.github && (
										<Tooltip>
											<TooltipTrigger asChild>
												<a
													href={project.github}
													target="_blank"
													rel="noopener noreferrer"
													aria-label={`View ${project.title} source on GitHub`}
													className="w-[50px] xl:w-[70px] h-[50px] xl:h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
													<BsGithub className="text-white text-3xl group-hover:text-accent" />
												</a>
											</TooltipTrigger>
											<TooltipContent>
												<p>GitHub project</p>
											</TooltipContent>
										</Tooltip>
									)}
								</TooltipProvider>
							</div>
						</div>
					</div>
					<div className="w-full xl:w-[50%]">
						<Swiper
							spaceBetween={30}
							slidesPerView={1}
							className="xl:h-[520px] mb-12"
							onSlideChange={handleSlideChange}>
							{projects.map((project, index) => (
								<SwiperSlide
									key={index}
									className="w-full">
									<div className="h-[460px] relative group flex justify-center items-center bg-pink-50/20">
										<div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
										<div className="relative w-full h-full">
											<Image
												src={project.image}
												fill
												sizes="(min-width: 1200px) 600px, 100vw"
												className="object-contain"
												alt={`Screenshot of ${project.title}`}
											/>
										</div>
									</div>
								</SwiperSlide>
							))}
							<WorkSliderBtns
								containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
								btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
							/>
						</Swiper>
					</div>
				</div>
			</div>
		</motion.section>
	);
}
