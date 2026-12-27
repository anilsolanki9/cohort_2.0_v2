var arr = [
  { songName: "Jale 2", url: "./songs/Jale 2.mp3", img: "./images/jale.jpg" },
  { songName: "Pehle Bhi main", url: "./songs/Pehle Bhi Main.mp3", img: "./images/animal.jpg" },
  { songName: "Ram siya ram", url: "./songs/Ram Siya Ram.mp3", img: "./images/ram.jpg" },
  { songName: "Arjan Valley", url: "./songs/Arjan Vailly Ne.mp3", img: "./images/animal.jpg" },
];

var allSongsContainer = document.querySelector("#all-songs");
var poster = document.querySelector("#left");

var playBtn = document.querySelector("#play");
var backwardBtn = document.querySelector("#backward");
var forwardBtn = document.querySelector("#forward");

var audio = new Audio();
var selectedSongIdx = 0; // index of selected song

let flag = 0;

function addSongs() {
  var clutter = "";

  arr.forEach(function (elem, index) {
    clutter += `<div class="song-card" id=${index}>
    <div class="part1">
        <img src=${elem.img} alt="">
        <h2>${elem.songName}</h2>
    </div>
    <h6>3:56</h6>
</div>`;
  });

  allSongsContainer.innerHTML = clutter;
  audio.src = arr[selectedSongIdx].url;
  poster.style.backgroundImage = `url(${arr[selectedSongIdx].img})`;
}
addSongs();

allSongsContainer.addEventListener("click", function (dets) {
  selectedSongIdx = dets.target.id;
  audio.src = arr[selectedSongIdx].url;
  poster.style.backgroundImage = `url(${arr[selectedSongIdx].img})`;

  playBtn.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
  flag = 1;
  audio.play();
});

play.addEventListener("click", function () {
  if (flag == 0) {
    play.innerHTML = `<i class="ri-pause-mini-fill"></i>`;
    mainFunction();
    audio.play();
    flag = 1;
  } else {
    play.innerHTML = `<i class="ri-play-mini-fill"></i>`;
    mainFunction();
    audio.pause();
    flag = 0;
  }
});

forward.addEventListener("click", function () {
  if (selectedSongIdx < arr.length - 1) {
    backward.style.opacity = 1;
    selectedSongIdx++;
    addSongs();
    audio.play();
  } else {
    forward.style.opacity = 0.4;
  }
});
backward.addEventListener("click", function () {
  if (selectedSongIdx > 0) {
    forward.style.opacity = 1;
    selectedSongIdx--;
    addSongs();
    audio.play();
  } else {
    backward.style.opacity = 0.4;
  }
});
