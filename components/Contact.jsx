"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

import services from "@/data/services";
import { FaPhoneAlt, FaEnvelope, FaMapMarkedAlt } from "react-icons/fa";
const info = [
	{
		icon: <FaPhoneAlt />,
		title: "Phone",
		description: "(+234) 906 8318 254",
	},
	{
		icon: <FaEnvelope />,
		title: "Email",
		description: "oyasikelly2000@gmail.com",
	},
	{
		icon: <FaMapMarkedAlt />,
		title: "Address",
		description: "Delta, Nigeria",
	},
];

import { motion } from "framer-motion";
import { useState } from "react";
import Loading from "@/components/Loading";
export default function Contact() {
	const [firstname, setFirstname] = useState("");
	const [lastname, setLastname] = useState("");
	const [email, setEmail] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [service, setService] = useState("");
	const [message, setMessage] = useState("");
	const [website, setWebsite] = useState(""); // honeypot, hidden from users
	const [loading, setLoading] = useState(false);
	const handleSelectChange = (value) => {
		setService(() => value);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		// Validate input fields
		if (!firstname.trim()) {
			alert("Please enter your Firstname.");
			return;
		}
		if (!lastname.trim()) {
			alert("Please enter your Lastname.");
			return;
		}
		if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			alert("Please enter a valid Email address.");
			return;
		}
		if (!/^\+?[\d\s()-]{7,20}$/.test(phoneNumber.trim())) {
			alert("Please enter a valid Phone Number.");
			return;
		}
		if (!service.trim()) {
			alert("Please select a Service.");
			return;
		}
		if (!message.trim()) {
			alert("Please enter a Message.");
			return;
		}

		const form = {
			firstname,
			lastname,
			email,
			phoneNumber,
			service,
			message,
			website, // honeypot
		};
		setLoading(true);

		try {
			const response = await fetch("/api/submit", {
				method: "POST",
				headers: {
					Accept: "application/json",
					"Content-Type": "application/json",
				},
				body: JSON.stringify(form),
			});

			if (!response.ok) {
				const content = await response.json().catch(() => ({}));
				throw new Error(content.message || "Error in submission, please try again.");
			}

			alert("Thanks! Your message has been sent. I'll get back to you soon.");

			// Reset only after a successful submission
			setFirstname("");
			setLastname("");
			setEmail("");
			setPhoneNumber("");
			setService("");
			setMessage("");
		} catch (err) {
			alert(err.message || "Error in submission, please try again.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div>
			{loading && <Loading />}
			<motion.section
				initial={{ opacity: 0 }}
				animate={{
					opacity: 1,
					transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
				}}
				className="py-6 px-6 pb-10 relative mb-20 xl:mb-10">
				<div className="container mx-auto">
					<div className="flex flex-col xl:flex-row gap-[30px]">
						{/* form */}
						<div className="xl:w-[50%] order-2 xl:order-none">
							<form
								className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl"
								onSubmit={handleSubmit}>
								<h3 className="text-2xl xl:text-4xl text-accent">
									Let&apos;s work together
								</h3>
								<p className="text-sm xl:text-md text-white/60 ">
									Have a project in mind or a role to fill? Tell me a little
									about it and I&apos;ll get back to you soon.
								</p>
								{/* input */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<Input
										type="text"
										name="firstname"
										autoComplete="given-name"
										aria-label="First name"
										value={firstname}
										onChange={(e) => setFirstname(e.target.value)}
										placeholder="First name"
									/>
									<Input
										type="text"
										name="lastname"
										autoComplete="family-name"
										aria-label="Last name"
										value={lastname}
										onChange={(e) => setLastname(e.target.value)}
										placeholder="Last name"
									/>
									<Input
										type="email"
										name="email"
										autoComplete="email"
										aria-label="Email address"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										placeholder="Email address"
									/>
									<Input
										type="tel"
										name="phone"
										autoComplete="tel"
										aria-label="Phone number"
										value={phoneNumber}
										onChange={(e) => setPhoneNumber(e.target.value)}
										placeholder="Phone number"
									/>
								</div>
								{/* honeypot: hidden from people, bots tend to fill it */}
								<input
									type="text"
									name="website"
									tabIndex={-1}
									autoComplete="off"
									aria-hidden="true"
									className="hidden"
									value={website}
									onChange={(e) => setWebsite(e.target.value)}
								/>
								{/* service */}
								<Select
									value={service}
									onValueChange={handleSelectChange}>
									<SelectTrigger className="w-full text-sm xl:text-md">
										<SelectValue placeholder="Select a service" />
									</SelectTrigger>
									<SelectContent>
										<SelectGroup>
											<SelectLabel>Select a service</SelectLabel>
											{services.map((service) => (
												<SelectItem
													value={service.title}
													key={service.title}>
													{service.title}
												</SelectItem>
											))}

											{/* <SelectItem value="nst">SEO</SelectItem> */}
										</SelectGroup>
									</SelectContent>
								</Select>
								{/* textarea */}
								<Textarea
									className="h-[200px]"
									placeholder="Type your message here"
									value={message}
									onChange={(e) => setMessage(e.target.value)}
								/>
								{/* Button */}
								<Button
									type="submit"
									size="md"
									disabled={loading}
									className="max-w-40 disabled:opacity-60">
									{loading ? "Sending..." : "Send message"}
								</Button>
							</form>
						</div>
						{/* info */}
						<div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
							<ul className="flex flex-col gap-10">
								{info.map((item, index) => (
									<li
										key={index}
										className="flex items-center gap-6">
										<div className="w-[42px] h-[42px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
											<div className="text-[18px] xl:text-[28px]">
												{item.icon}
											</div>
										</div>
										<div className="flex-1">
											<p className="text-sm xl:text-md text-white/60">
												{item.title}
											</p>
											<h3 className="text-md xl:text-xl">{item.description}</h3>
										</div>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</motion.section>
		</div>
	);
}
