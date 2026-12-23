const storiesContainer = document.querySelector(".stories");
const fullScreen = document.querySelector(".fullscreen");
let progressBar = document.querySelector("#progress");

var clutter = "";
let objects = [
  {
    dp: "https://images.unsplash.com/photo-1648249986799-24a2162cffea?q=80&w=2055&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    story: "https://images.unsplash.com/photo-1648249986799-24a2162cffea?q=80&w=2055&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1722247410873-501b28cbc903?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    story: "https://images.unsplash.com/photo-1722247410873-501b28cbc903?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1755904042206-ae518456ef3d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    story: "https://images.unsplash.com/photo-1755904042206-ae518456ef3d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1742341830137-0e2279513a64?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    story: "https://images.unsplash.com/photo-1742341830137-0e2279513a64?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1628291734108-3034c5e7593c?q=80&w=1949&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    story: "https://images.unsplash.com/photo-1628291734108-3034c5e7593c?q=80&w=1949&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1647126004070-f0660c5d369e?q=80&w=1922&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    story: "https://images.unsplash.com/photo-1647126004070-f0660c5d369e?q=80&w=1922&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

objects.forEach((elem, idx) => {
  clutter += `
  <div class="story">
    <div class="inner">
      <img id=${idx} src=${elem.dp} alt="" />
    </div>
  </div>
  `;

  storiesContainer.innerHTML = clutter;
});

storiesContainer.addEventListener("click", (dets) => {
  let story = dets.target.closest(".story");
  if (!story) return;
  let imgSrc = objects[dets.target.closest(".story").querySelector("img").id].story;

  let img = new Image();
  img.src = imgSrc;
  fullScreen.appendChild(img);
  let width = 0;
  function xyz() {
    progressBar.style.width = `${width}%`;
    width++;
  }

  let int = setInterval(xyz, 20);

  setTimeout(() => {
    fullScreen.removeChild(img);
    clearInterval(int);
    progressBar.style.width = `0px`;
  }, 2100);
});
