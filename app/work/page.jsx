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

const projects = [
	{
		num: "01",
		category: "Multi-platform",
		title: "StudMac",
		description:
			"A study platform for Nigerian university students: past questions, lecture notes, AI practice quizzes, an AI study planner, peer study groups and a CGPA tracker. Shipped as a web app plus Android and Windows desktop apps (Electron), now serving FUPRE students with 1,100+ study materials.",
		stack: [
			{ name: "Next.js" },
			{ name: "TypeScript" },
			{ name: "PostgreSQL" },
			{ name: "Neon" },
			{ name: "Tailwind CSS" },
			{ name: "Electron" },
		],
		image: "/images/work/studmac.webp",
		live: "https://studmac.com",
		github: "",
	},
	{
		num: "02",
		category: "Client · Nonprofit",
		title: "KUPEXSA-USA",
		description:
			"Website for the Kumba Presbyterian Ex-Students Association, USA: a diaspora alumni network with 15 chapters. Covers programs, impact stories, events, fundraising campaigns, membership sign-up and donations.",
		stack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "React" }],
		image: "/images/work/kupexsa-usa.webp",
		live: "https://kupexsausa.com",
		github: "",
	},
	{
		num: "03",
		category: "Client · Nonprofit",
		title: "Sceptic Barons",
		description:
			"Website for a US-based nonprofit that has served communities in Cameroon since 2018, tackling poverty, homelessness, health and education. Presents its programs, impact and ways to get involved, with donation calls to action throughout.",
		stack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "React" }],
		image: "/images/work/sceptic-barons.webp",
		live: "https://sceptic-barons.vercel.app",
		github: "",
	},
	{
		num: "04",
		category: "Client · Web & Desktop",
		title: "Spy-West Coop",
		description:
			"A cooperative management system with separate member and admin portals. Members view transactions, manage loans and update their profiles; admins manage members, sync data, send invites and oversee operations. Delivered as both a web and a desktop application.",
		stack: [
			{ name: "Electron" },
			{ name: "Next.js" },
			{ name: "Node.js" },
			{ name: "Prisma" },
			{ name: "PostgreSQL" },
		],
		image: "/images/work/spywest-coop.webp",
		live: "https://spywestcoop.com",
		github: "",
	},
	{
		num: "05",
		category: "Fullstack",
		title: "SunSchool Quiz",
		description:
			"A Christian quiz platform for Sunday school students and churches: Bible quizzes with instant feedback on correct and incorrect answers, user accounts and a try-before-you-join demo mode.",
		stack: [
			{ name: "Next.js" },
			{ name: "Supabase" },
			{ name: "Tailwind CSS" },
			{ name: "shadcn/ui" },
			{ name: "Framer Motion" },
		],
		image: "/images/work/sunschool-quiz.webp",
		live: "https://sunschoolquiz.com",
		github: "https://github.com/Oyasikelly/QuizMaster",
	},
	{
		num: "06",
		category: "Fullstack · AI",
		title: "QuizMentor",
		description:
			"An AI-powered quiz platform for teachers and students: teachers generate and run assessments, students practise and track their progress.",
		stack: [
			{ name: "Next.js" },
			{ name: "TypeScript" },
			{ name: "OpenAI" },
			{ name: "Supabase" },
			{ name: "PostgreSQL" },
			{ name: "Prisma" },
		],
		image: "/images/work/project-5.png",
		live: "https://quizmentorofficial2025.vercel.app/",
		github: "",
	},
	{
		num: "07",
		category: "Fullstack",
		title: "Event Trybe",
		description:
			"An event management platform to create, manage and track events, from small workshops to large conferences.",
		stack: [
			{ name: "Next.js" },
			{ name: "TypeScript" },
			{ name: "Prisma" },
			{ name: "PostgreSQL" },
			{ name: "Neon" },
		],
		image: "/images/work/project-27.png",
		live: "https://event-trybe.vercel.app/",
		github: "",
	},
	{
		num: "08",
		category: "Client · Fullstack",
		title: "Prosmith",
		description:
			"Website for an energy solutions company connecting customers with energy experts for custom installations, with an enquiry form that emails the team directly.",
		stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }, { name: "Nodemailer" }],
		image: "/images/work/project-4.png",
		live: "https://prosmith.vercel.app",
		github: "https://github.com/Oyasikelly/PROSMITH",
	},
	{
		num: "09",
		category: "Client · Ecommerce",
		title: "Boca Ltd",
		description:
			"A UK online store for portable gadgets and workspace essentials, priced in GBP, with curated categories such as New Arrivals, Essentials and Gadgets.",
		stack: [{ name: "Shopify" }],
		image: "/images/work/project-1.png",
		live: "https://www.bocaltd.com",
		github: "",
	},
	{
		num: "10",
		category: "Client · Fullstack",
		title: "Boost Business Hub",
		description:
			"Website for a Nigerian tech education and consulting company offering hands-on training, mentorship and corporate upskilling programmes.",
		stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }, { name: "Supabase" }],
		image: "/images/work/project-21.png",
		live: "https://boost-business-hub.vercel.app",
		github: "https://github.com/Oyasikelly/Boost-Business-Hub",
	},
	{
		num: "11",
		category: "Own business",
		title: "KelightElectrical",
		description:
			"Website for KelightElectrical, my own electrical services business, covering installations, maintenance and repairs for homes, businesses and industry.",
		stack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "Supabase" }],
		image: "/images/work/project-25.png",
		live: "https://kelightelectrical.vercel.app",
		github: "https://github.com/Oyasikelly/kelightelectrical",
	},
	{
		num: "12",
		category: "Fullstack",
		title: "ApplyForU",
		description:
			"A job application platform where users create profiles, upload resumes and apply for jobs from one place.",
		stack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "Tailwind CSS" }],
		image: "/images/work/project-23.png",
		live: "https://applyforu.vercel.app",
		github: "https://github.com/Oyasikelly/applyForU",
	},
	{
		num: "13",
		category: "Frontend · APIs",
		title: "IP Address Tracker",
		description:
			"Look up an IP address and see its geographical details on an interactive map.",
		stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }, { name: "REST APIs" }],
		image: "/images/work/project-16.png",
		live: "https://ip-address-tracker-spyr.vercel.app/",
		github: "https://github.com/Oyasikelly/ip-address-tracker",
	},
];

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
