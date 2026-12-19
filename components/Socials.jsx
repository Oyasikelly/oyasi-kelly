import {
	FaLinkedinIn,
	FaWhatsapp,
	FaTwitter,
	FaFacebook,
	FaInstagram,
	FaGithub,
} from "react-icons/fa";

const socials = [
	{ icon: <FaGithub />, label: "GitHub", path: "https://github.com/Oyasikelly" },
	{ icon: <FaLinkedinIn />, label: "LinkedIn", path: "https://www.linkedin.com/in/kelly-oyasi" },
	{ icon: <FaWhatsapp />, label: "WhatsApp", path: "https://wa.me/2347085704771" },
	{ icon: <FaTwitter />, label: "X (Twitter)", path: "https://x.com/kelscode101" },
	{ icon: <FaFacebook />, label: "Facebook", path: "https://web.facebook.com/oyasi.kelly" },
	// { icon: <FaInstagram />, path: "https://www.instagram.com/kellyzoyasi2000" },
];

export default function Socials({ containerStyles, iconStyles }) {
	return (
		<div className={containerStyles}>
			{socials.map((social, index) => (
				<a
					href={social.path}
					key={index}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={social.label}
					className={iconStyles}>
					{social.icon}
				</a>
			))}
		</div>
	);
}
