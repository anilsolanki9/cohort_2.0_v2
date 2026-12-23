const elems = document.querySelectorAll(".elem");
elems.forEach((elem) => {
  let img = elem.querySelector("img");

  elem.addEventListener("mousemove", (dets) => {
    img.style.opacity = 1;
    console.log(dets);
    img.style.left = dets.layerX + "px";
    // img.style.top = dets.layerY + "px";
  });
  elem.addEventListener("mouseleave", (dets) => {
    img.style.opacity = 0;
  });
});
