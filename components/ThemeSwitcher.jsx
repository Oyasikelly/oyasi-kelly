"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoColorPaletteOutline } from "react-icons/io5";
import { THEMES, THEME_STORAGE_KEY } from "@/lib/theme";

const STORAGE_KEY = THEME_STORAGE_KEY;

function applyTheme(id) {
	document.documentElement.dataset.theme = id;
	try {
		localStorage.setItem(STORAGE_KEY, id);
	} catch {}
}

export default function ThemeSwitcher({ align = "right" }) {
	const [open, setOpen] = useState(false);
	const [current, setCurrent] = useState("emerald");
	const ref = useRef(null);

	useEffect(() => {
		setCurrent(document.documentElement.dataset.theme || "emerald");
	}, []);

	// Close on outside click or Escape
	useEffect(() => {
		if (!open) return;
		const onClick = (e) => {
			if (ref.current && !ref.current.contains(e.target)) setOpen(false);
		};
		const onKey = (e) => e.key === "Escape" && setOpen(false);
		document.addEventListener("pointerdown", onClick);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("pointerdown", onClick);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);

	function choose(id, e) {
		setCurrent(id);
		setOpen(false);
		if (id === document.documentElement.dataset.theme) return;

		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!document.startViewTransition || reduce) {
			applyTheme(id);
			return;
		}

		// Circular reveal of the new theme, growing from the clicked swatch
		const x = e.clientX;
		const y = e.clientY;
		const radius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y)
		);
		const transition = document.startViewTransition(() => applyTheme(id));
		transition.ready.then(() => {
			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${radius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 700,
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
					pseudoElement: "::view-transition-new(root)",
				}
			);
		});
	}

	return (
		<div ref={ref} className="relative">
			<button
				type="button"
				aria-label="Change colour theme"
				aria-expanded={open}
				aria-haspopup="true"
				onClick={() => {
					setCurrent(document.documentElement.dataset.theme || "emerald");
					setOpen((o) => !o);
				}}
				className="w-11 h-11 rounded-full border border-accent/40 text-accent text-2xl flex items-center justify-center hover:bg-accent hover:text-primary transition-colors duration-300">
				<IoColorPaletteOutline />
			</button>

			<AnimatePresence>
				{open && (
					<motion.div
						role="menu"
						initial={{ opacity: 0, y: -8, scale: 0.95 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -8, scale: 0.95 }}
						transition={{ duration: 0.18 }}
						className={`absolute ${
							align === "left" ? "left-0" : "right-0"
						} top-14 z-[70] w-48 rounded-xl border border-white/10 bg-surface p-2 shadow-2xl`}>
						<p className="px-2 pb-1 text-xs uppercase tracking-widest text-white/50">
							Theme
						</p>
						{THEMES.map((t) => (
							<button
								key={t.id}
								type="button"
								role="menuitemradio"
								aria-checked={current === t.id}
								onClick={(e) => choose(t.id, e)}
								className={`w-full flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-left transition-colors hover:bg-white/5 ${
									current === t.id ? "text-accent" : "text-white/80"
								}`}>
								<span
									className="relative w-6 h-6 rounded-full border border-white/20 overflow-hidden shrink-0"
									style={{ background: t.bg }}>
									<span
										className="absolute inset-[5px] rounded-full"
										style={{ background: t.accent }}
									/>
								</span>
								<span className="flex-1">{t.name}</span>
								{current === t.id && <span aria-hidden="true">●</span>}
							</button>
						))}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
