let postCard = document.querySelector("#card");
let heartContainer = document.querySelector("#like-container");
let likeIcon = document.querySelector("#like-icon");
let likeBtn = document.querySelector("#like-btn");

let isLiked = false;

const animationDuration = 1000;
const heartSize = 85;

function toggleLike() {
  isLiked = !isLiked;
  likeBtn.classList.toggle("liked");
  if (isLiked) {
    createHeartAnimation();
  }
}

function createHeartAnimation() {
  likeIcon.classList.add("like-animation");
  setTimeout(() => {
    likeIcon.classList.remove("like-animation");
  }, 1000);
}

likeBtn.addEventListener("click", toggleLike);

postCard.addEventListener("dblclick", () => {
  if (!isLiked) {
    isLiked = true;
    likeBtn.classList.add("liked");
  }

  createHeartAnimation();
});
