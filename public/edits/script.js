// Fill these in
const reel = "videos/showreel.mp4"; // e.g. "videos/showreel.mp4"
// Vertical (9:16): two talking heads and one teaser
const clips = [
	"videos/talking-head-1.mp4",
	"videos/talking-head-2.mp4",
	"videos/recap-1.mp4",
];
// Horizontal (16:9): the recap
const recap = "videos/recap-2.mp4";
const links = {
	"Talking heads on TikTok": "https://www.tiktok.com/@mohthoughtss",
	"Talking heads on Instagram": "https://www.instagram.com/mohthoughts/",
	"Hobby edits on Instagram": "https://www.instagram.com/moh.visulas/",
};

function video(src) {
	const v = document.createElement("video");
	v.muted = true;
	v.defaultMuted = true;
	v.autoplay = true;
	v.loop = true;
	v.playsInline = true;
	v.src = src;
	return v;
}
if (reel) {
	const v = video(reel);
	document.getElementById("reel").replaceChildren(v);
	const b = document.getElementById("play");
	b.hidden = false;
	b.onclick = () => {
		v.loop = false;
		v.currentTime = 0;
		v.muted = false;
		v.play();
	};
	v.onended = () => {
		v.muted = true;
		v.loop = true;
		v.play();
	};
}
{
	const h = document.createElement("h2");
	h.textContent = "Short-form content";
	const g = document.createElement("div");
	g.className = "grid shorts";
	for (const src of [...clips, recap]) {
		const f = document.createElement("div");
		f.className = "frame";
		f.append(src ? video(src) : "Clip coming soon");
		g.append(f);
	}
	g.lastChild.classList.add("wide");
	document.getElementById("work").append(h, g);
}
const have = Object.entries(links).filter((l) => l[1]);
if (have.length) {
	const p = document.getElementById("contact");
	p.textContent = "";
	for (const [n, u] of have) {
		const a = document.createElement("a");
		a.className = "btn";
		a.textContent = n;
		const icon = n.includes("TikTok")
			? "tiktok"
			: n.includes("Instagram")
				? "instagram"
				: "";
		if (icon) {
			const i = new Image();
			i.alt = "";
			i.onerror = () => i.remove();
			i.src = "logos/" + icon + ".svg";
			a.prepend(i);
		}
		a.href = u;
		a.target = "_blank";
		a.rel = "noopener";
		p.append(a, " ");
	}
	p.style.cssText = "display:flex;flex-wrap:wrap;gap:.6rem";
}
addEventListener(
	"scroll",
	() => {
		const d = document.documentElement;
		document.getElementById("playhead").style.width =
			(100 * scrollY) / (d.scrollHeight - innerHeight || 1) + "%";
	},
	{ passive: true },
);
if (
	"IntersectionObserver" in window &&
	!matchMedia("(prefers-reduced-motion: reduce)").matches
) {
	const io = new IntersectionObserver((es) =>
		es.forEach((e) => {
			if (e.isIntersecting) {
				e.target.classList.remove("wait");
				io.unobserve(e.target);
			}
		}),
	);
	document.querySelectorAll("main h2, .grid").forEach((el) => {
		el.classList.add("reveal", "wait");
		io.observe(el);
	});
}
