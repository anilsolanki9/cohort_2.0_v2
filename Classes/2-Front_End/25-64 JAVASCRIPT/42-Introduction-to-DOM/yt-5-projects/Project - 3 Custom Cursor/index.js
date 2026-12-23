let main = document.querySelector("main");
let small = document.querySelector("#cursor .small");
let big = document.querySelector("#cursor .big");

main.addEventListener("mousemove", (dets) => {
  console.log(dets.clientX, dets.clientY);
  small.style.top = `${dets.clientY}px`;
  small.style.left = `${dets.clientX}px`;

  big.style.top = `${dets.clientY}px`;
  big.style.left = `${dets.clientX}px`;
});
