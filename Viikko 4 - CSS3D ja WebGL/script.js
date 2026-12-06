/* ---------- Scroll parallax + 3D depth ---------- */
const scene = document.querySelector("#scroll-parallax");
const layers = document.querySelectorAll("#scroll-parallax .layer");

const PERSPECTIVE = 800; // must match perspective in style.css
const DEPTH = 200; // how far back the furthest layers are pushed (px)

function updateLayers() {
  const y = window.scrollY;
  layers.forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed);
    const z = -speed * DEPTH; // bigger speed = further away
    const scale = 1 - z / PERSPECTIVE; // cancels out the shrinking caused by depth
    layer.style.transform =
      `translateY(${y * speed}px) translateZ(${z}px) scale(${scale})`;
  });
}

/* Mouse moves the viewpoint, so layers shift relative to each other */
scene.addEventListener("mousemove", (event) => {
  const rect = scene.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  scene.style.perspectiveOrigin = `${x}% ${y}%`;
});

/* ---------- Hamburger menu ---------- */
const nav = document.querySelector("nav");

document.querySelector("#hamburger").addEventListener("click", () => {
  nav.classList.toggle("nav-active");
});

nav.addEventListener("click", () => nav.classList.remove("nav-active"));

/* ---------- Scroll progress bar ---------- */
const progressBar = document.querySelector("#progress-bar");

function updateProgress() {
  const scrollTop = window.scrollY;
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  progressBar.style.width = progress + "%";
}

/* One scroll listener for everything */
window.addEventListener("scroll", () => {
  updateLayers();
  updateProgress();
});

updateLayers();