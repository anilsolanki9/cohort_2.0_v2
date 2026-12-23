// https://images.unsplash.com/photo-1559563213-ca20b761abc8?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
// https://images.unsplash.com/flagged/photo-1555294383-fa3c153a53af?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
// https://images.unsplash.com/photo-1553544923-37efbe6ff816?q=80&w=1927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
// https://images.unsplash.com/photo-1747926218821-27beaa3af922?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D
// https://images.unsplash.com/photo-1620408009927-f5752481c625?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D

let isFollowed = false;

let followBtn = document.querySelector("#add");
let state = document.querySelector("p");

followBtn.addEventListener("click", () => {
  if ((isFollowed = !isFollowed)) {
    followBtn.textContent = "Folliwing";
    state.textContent = "Friend";
  } else {
    followBtn.textContent = "Follow";
    state.textContent = "Stranger";
  }
});
