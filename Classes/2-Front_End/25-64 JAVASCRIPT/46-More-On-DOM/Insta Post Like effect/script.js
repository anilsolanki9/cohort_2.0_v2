let likeDetectLayer = document.querySelector(".like-layer");
let likeIcon = document.querySelector("#like-icon");

let followBtn = document.querySelector(".follow-btn");
// addd remove class followed

let playBtn = document.querySelector("i.play");
let musicBtn = document.querySelector("i.sound");

let reel = document.querySelector("#reel"); // video

let timer = 0;

let isPlaying = true;
let isMuted = true;

function videoSettingManage() {
  playBtn.className = isPlaying ? "fa-solid fa-pause play" : "fa-solid fa-play play";
  musicBtn.className = isMuted ? "fa-solid fa-volume-xmark sound" : "fa-solid fa-volume-high sound";
}
videoSettingManage();

//-------------------------------------------------
const animationDuration = 1000;
const heartSize = 85;

function createHeartAnimation() {
  likeIcon.classList.add("like-animation");
  setTimeout(() => {
    likeIcon.classList.remove("like-animation");
  }, 1000);
}

let clickTimer;

likeDetectLayer.addEventListener("dblclick", (dets) => {
  clearTimeout(clickTimer);

  let x = dets.layerX >= likeDetectLayer.clientWidth - 40 ? dets.layerX - 30 : dets.layerX;
  if (x - 40 < 0) x = x + 30;

  let y = dets.layerY <= (likeDetectLayer.clientHeight * 30) / 100 ? (likeDetectLayer.clientHeight * 20) / 100 : dets.layerY;
  if (y > likeDetectLayer.clientHeight - 130) y = y - 30;

  likeIcon.style.left = x + "px";
  likeIcon.style.top = y + "px";

  createHeartAnimation();
});

likeDetectLayer.addEventListener("click", () => {
  clearTimeout(clickTimer);

  clickTimer = setTimeout(() => {
    playBtn.click();
  }, 300);
});

followBtn.addEventListener("click", () => {
  if (followBtn.textContent === "Follow") {
    followBtn.textContent = "Following";
    followBtn.classList.add("followed");
  } else {
    followBtn.textContent = "Follow";
    followBtn.classList.remove("followed");
  }
});

playBtn.addEventListener("click", () => {
  isPlaying ? reel.pause() : reel.play();
  isPlaying = !isPlaying;
  videoSettingManage(isPlaying, isMuted);
});

musicBtn.addEventListener("click", () => {
  reel.muted = isMuted ? false : true;
  isMuted = !isMuted;

  videoSettingManage(isPlaying, isMuted);
});

window.addEventListener("keydown", (dets) => {
  if (dets.key === "m") {
    musicBtn.click();
  } else if (dets.key === " ") {
    playBtn.click();
  } else if (dets.key === "f") {
    followBtn.click();
  }
});
