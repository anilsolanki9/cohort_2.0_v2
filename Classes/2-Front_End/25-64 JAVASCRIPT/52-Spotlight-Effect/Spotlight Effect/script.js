let images = [
  "https://images.unsplash.com/photo-1631641551473-fbe46919289d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1510256506868-484d0db06ee2?q=80&w=2012&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1680552524373-1d0fdc7145a1?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1698197559929-051316b10cc9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1628063704018-b0cab7808dfe?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
];
let idx = Math.floor(Math.random() * images.length);
document.querySelector("main").style.background = `url(${images[idx]})`;

document.addEventListener("mousemove", (dets) => {
  document.documentElement.style.setProperty("--x", dets.clientX + "px");
  document.documentElement.style.setProperty("--y", dets.clientY + "px");
});
