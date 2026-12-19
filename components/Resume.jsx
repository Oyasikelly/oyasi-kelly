"use client";

import {
	FaHtml5,
	FaReact,
	FaCss3,
	FaFigma,
	FaNodeJs,
	FaJs,
} from "react-icons/fa";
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

// About data

const about = {
	title: "About me",
	description:
		"I'm a full-stack developer and a First Class graduate in Electrical and Electronic Engineering from the Federal University of Petroleum Resources, Effurun (FUPRE). I build production web, mobile and desktop apps for students, nonprofits and businesses, and I bring an engineer's approach to every product: understand the problem, design carefully, and ship something reliable.",
	info: [
		{
			fieldName: "Name",
			fieldValue: "Oyasi Kelly",
		},
		{
			fieldName: "Degree",
			fieldValue: "BEng (First Class)",
		},
		{
			fieldName: "Phone",
			fieldValue: "(+234) 906 831 8254",
		},
		{
			fieldName: "Experience",
			fieldValue: "4+ Years",
		},
		{
			fieldName: "Email",
			fieldValue: "oyasikelly2000@gmail.com",
		},
		{
			fieldName: "Freelance",
			fieldValue: "Available",
		},
		{
			fieldName: "Languages",
			fieldValue: "English, Urhobo",
		},
	],
};

// Experience data

const experience = {
	icon: "/images/resume/Badge.svg",
	title: "My experience",
	description:
		"From client websites to a multi-platform study app used by university students, I take products from idea to production.",
	items: [
		{
			company: "StudMac",
			position: "Lead Developer",
			duration: "2026 - Present",
			role: [
				"Built StudMac, a study platform for FUPRE students with past questions, notes, AI practice quizzes and a CGPA tracker.",
				"Shipped it on web, Android and Windows (Electron), launching publicly in November 2026.",
				"Grew the library to 1,100+ study materials across 29 departments.",
			],
		},
		{
			company: "Freelance · Kelscode Agency",
			position: "Full-Stack Developer",
			duration: "2022 - Present",
			role: [
				"Delivered client sites and apps including KUPEXSA-USA, Sceptic Barons, Spy-West Coop, SunSchool Quiz, Prosmith and Boca Ltd.",
				"Built a cooperative management system with member and admin portals, delivered as web and desktop apps.",
				"Gather requirements with clients and ship tailored solutions with Next.js, TypeScript and Supabase.",
			],
		},
		{
			company: "HNG Internship (HNG12)",
			position: "Frontend Developer Intern",
			duration: "2025",
			role: [
				"Built and shipped projects to tight deadlines in a remote, fast-paced internship.",
				"Created a conference ticket generator with form validation and image upload.",
			],
		},
		{
			company: "Independent",
			position: "Researcher (Analog Circuits)",
			duration: "2022 - 2026",
			role: [
				"Researched analog circuit topics for academic work and wrote clear, summarised technical reports.",
				"Collaborated with peers to present findings on analog circuit design.",
			],
		},
	],
};

// Educational data

const education = {
	icon: "/images/resume/Graduation_Cap.svg",
	title: "My education",
	description:
		"My engineering degree gave me a strong foundation in analysis and problem-solving, which I apply to designing reliable software.",
	items: [
		{
			institution: "Federal University of Petroleum Resources, Effurun",
			degree: "BEng Electrical & Electronic Engineering (First Class Honours)",
			duration: "Graduated 2026",
		},
		{
			institution: "HNG Internship",
			degree: "HNG12 Frontend Track",
			duration: "2025",
		},
		{
			institution: "Frontend Mentor",
			degree: "Frontend challenges (self-directed)",
			duration: "2023 - 2025",
		},
	],
};

// Skills data

const skills = {
	icon: "/images/resume/skills.gif",
	title: "My Skills",
	description:
		"My skills in web development, honed through continuous learning and hands-on projects, reflect a blend of creativity and technical expertise, deeply rooted in the analytical and problem-solving foundation from my Electrical Engineering studies.",
	skillList: [
		{
			icon: <FaHtml5 />,
			name: "HTML5",
		},
		{
			icon: <FaCss3 />,
			name: "CSS3",
		},
		{
			icon: <FaJs />,
			name: "JavaScript",
		},
		{
			icon: <SiTypescript />,
			name: "TypeScript",
		},
		{
			icon: <FaReact />,
			name: "React",
		},
		{
			icon: <FaNodeJs />,
			name: "Node.js",
		},
		{
			icon: <FaFigma />,
			name: "Figma",
		},
		{
			icon: <SiNextdotjs />,
			name: "Next.js",
		},
		{
			icon: <SiTailwindcss />,
			name: "Tailwind CSS",
		},
		{
			icon: <SiSupabase />,
			name: "Supabase",
		},
		{
			icon: <SiShopify />,
			name: "Shopify",
		},
		{
			icon: <SiPostgresql />,
			name: "PostgreSQL",
		},
		{
			icon: <SiPrisma />,
			name: "Prisma",
		},
		{
			icon: <SiElectron />,
			name: "Electron",
		},
	],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

export default function Resume() {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{
				opacity: 1,
				transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
			}}
			className="min-h-[80vh] flex items-center justify-center px-14 xl:px-0 py-12 xl:py-0 my-20 xl:my-10 h-full">
			<div className="container mx-auto pb-8">
				<Tabs
					defaultValue="experience"
					className="flex flex-col xl:flex-row gap-[60px]">
					<TabsList className="text-sm xl:text-md flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
						<TabsTrigger value="experience">Experience</TabsTrigger>
						<TabsTrigger value="education">Education</TabsTrigger>
						<TabsTrigger value="skills">Skills</TabsTrigger>
						<TabsTrigger value="about">About me</TabsTrigger>
					</TabsList>

					{/* content */}
					<div className="min-h-[70vh] w-full">
						<TabsContent
							value="experience"
							className="w-full">
							{/* Experience */}
							<div className="flex flex-col gap-[30px] text-center xl:text-left">
								<h3 className="text-2xl xl:text-4xl font-bold">
									{experience.title}
									<span
										role="img"
										aria-label="flexed biceps">
										💪🏾
									</span>
								</h3>
								<p className="text-sm xl:text-md max-w-[500px] text-white/60 mx-auto xl:mx-0">
									{experience.description}
								</p>
								<ScrollArea className="h-[400px]">
									<ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
										{experience.items.map((item, index) => (
											<li
												key={index}
												className="bg-surface-2 h-[184px] py-6 px-10 rounded-xl flex flex-col items-center lg:items-start gap-1 overflow-auto scrollbar-none">
												<span className="text-accent">{item.duration}</span>
												<h3 className="text-md xl:text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
													{item.position}
												</h3>

												<div className="flex items-center gap-3">
													{/* dot */}
													<span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
													<p className="text-white/80">{item.company}</p>
												</div>
												<ul className="w-auto pb-4">
													{item.role.map((rol, idx) => (
														<li
															key={idx}
															className="flex items-center gap-3 mt-4 self-start">
															<span className="w-[15px] h-[6px] rounded-full bg-accent self-start"></span>
															<span className="self-start -mt-2 text-white/40">
																{rol}
															</span>
														</li>
													))}
												</ul>
											</li>
										))}
									</ul>
								</ScrollArea>
							</div>
						</TabsContent>
						{/* Education */}
						<TabsContent
							value="education"
							className="w-full">
							<div className="flex flex-col gap-[30px] text-center xl:text-left">
								<h3 className="text-4xl font-bold">
									{education.title}
									<span
										role="img"
										aria-label="graduation cap">
										🎓
									</span>
								</h3>
								<p className="max-w-[500px] text-white/60 mx-auto xl:mx-0">
									{education.description}
								</p>
								<ScrollArea className="h-[400px]">
									<ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
										{education.items.map((item, index) => (
											<li
												key={index}
												className="bg-surface-2 h-auto py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
												<span className="text-accent">{item.duration}</span>
												<h3 className="text-xl max-w-[320px] min-h-[60px] text-center lg:text-left leading-snug">
													{item.degree}
												</h3>

												<div className="flex items-center gap-3">
													{/* dot */}
													<span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
													<p className="text-white/60">{item.institution}</p>
												</div>
											</li>
										))}
									</ul>
								</ScrollArea>
							</div>
						</TabsContent>
						{/* skills */}
						<TabsContent
							value="skills"
							className="w-full h-full">
							<div className="flex flex-col gap-[30px]">
								<div className="flex flex-col gap-[30px] text-center xl:text-left">
									<h3 className="text-4xl font-bold">{skills.title}🤹🏾‍♂️</h3>
									<p className="max-w-[500px] text-white/60 mx-auto xl:mx-0">
										{skills.description}
									</p>
								</div>
								<ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:gap-[30px] gap-4">
									{skills.skillList.map((skill, index) => (
										<li key={index}>
											<TooltipProvider delayDuration={100}>
												<Tooltip>
													<TooltipTrigger className="w-full h-[150px] bg-surface-2 rounded-xl flex justify-center items-center group">
														<div className="text-6xl group-hover:text-accent  transition-all duration-300">
															{skill.icon}
														</div>
													</TooltipTrigger>
													<TooltipContent>
														<p>{skill.name}</p>
													</TooltipContent>
												</Tooltip>
											</TooltipProvider>
										</li>
									))}
								</ul>
							</div>
						</TabsContent>
						<TabsContent
							value="about"
							className="w-full text-center xl:text-left">
							<div className="flex flex-col gap-[30px]">
								<h3 className="text-4xl font-bold">{about.title}🧑🏽‍🦱</h3>
								<p className="max-w-[500px] text-white/60 mx-auto xl:mx-0">
									{about.description}
								</p>
								<ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-6 max-w-[620px] mx-auto xl:mx-0">
									{about.info.map((item, index) => (
										<li
											key={index}
											className={`flex items-center justify-center xl:justify-start gap-4 min-w-0 ${
												item.fieldName === "Email" ? "xl:col-span-2" : ""
											}`}>
											<span className="text-white/60 shrink-0">
												{item.fieldName}
											</span>
											<span className="text-xl min-w-0 break-words">
												{item.fieldValue}
											</span>
										</li>
									))}
								</ul>
							</div>
						</TabsContent>
					</div>
				</Tabs>
			</div>
		</motion.div>
	);
}
