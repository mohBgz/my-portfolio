// Fill these in
const reel = "https://www.youtube.com/watch?v=Wev_e5ivUfM"; // your YouTube link
const clips = [
	"videos/talking-head-1.mp4",
	"videos/talking-head-2.mp4",
	"videos/recap-1.mp4",
]; // vertical
const recap = "videos/recap-2.mp4"; // horizontal

// Showreel: click the cover to play
const box = document.getElementById("reel");
const id = (reel.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) ||
	[])[1];
if (id) {
	box.addEventListener(
		"click",
		() => {
			const frame = document.createElement("iframe");
			Object.assign(frame, {
				title: "Showreel",
				allow: "autoplay; encrypted-media; picture-in-picture",
				allowFullscreen: true,
				referrerPolicy: "strict-origin-when-cross-origin",
				src: `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`,
			});
			const holder = document.createElement("div");
			holder.id = "reel";
			holder.append(frame);
			box.replaceWith(holder);
		},
		{ once: true },
	);
}

// Clips: silent loop, loaded and played only while on screen
const watcher = new IntersectionObserver(
	(entries) =>
		entries.forEach(({ target, isIntersecting }) => {
			if (isIntersecting) target.play().catch(() => {});
			else target.pause();
		}),
	{ threshold: 0.25 },
);

const grid = document.querySelector(".shorts");
[...clips, recap].forEach((src, i) => {
	const frame = document.createElement("div");
	frame.className = i === clips.length ? "frame wide" : "frame";
	const video = document.createElement("video");
	Object.assign(video, {
		muted: true,
		loop: true,
		playsInline: true,
		preload: "none",
		src,
	});
	frame.append(video);
	grid.append(frame);
	watcher.observe(video);
});

// Scroll timeline
const playhead = document.getElementById("playhead");
addEventListener(
	"scroll",
	() => {
		const max = document.documentElement.scrollHeight - innerHeight;
		playhead.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
	},
	{ passive: true },
);

// Fade sections in
const fader = new IntersectionObserver((entries) =>
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			entry.target.classList.remove("wait");
			fader.unobserve(entry.target);
		}
	}),
);
document.querySelectorAll("main > section:not(.hero)").forEach((section) => {
	section.classList.add("reveal", "wait");
	fader.observe(section);
});
