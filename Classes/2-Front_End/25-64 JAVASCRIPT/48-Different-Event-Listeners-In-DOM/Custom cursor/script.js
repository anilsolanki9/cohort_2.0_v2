let cursor = document.querySelector("#cursor");
console.log();

window.addEventListener("mousemove", (dets) => {
  cursor.style.left = `${dets.x}px`;
  cursor.style.top = dets.y + "px";
});

document.addEventListener("mouseenter", () => {
  cursor.style.opacity = 1;
});

document.addEventListener("mouseleave", () => {
  cursor.style.opacity = 0;
});
