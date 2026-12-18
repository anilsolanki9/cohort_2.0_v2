// Localstorage
let pendingTasks = [
  {
    taskTitle: "Task Title 1",
    createdAt: "Date of creation",
  },
];

let section = document.querySelector("#section");

let pendingBtn = document.querySelector("#pendingBtn");
let completedBtn = document.querySelector("#completedBtn");

let pendingPenal = document.querySelector("#pendingPenal");
let completedPenal = document.querySelector("#completedPenal");

let form = document.querySelector("form");
let taskTitle = document.querySelector("#taskTitle");

pendingBtn.addEventListener("click", function () {
  if (section.classList.contains("pending-tasks-view")) return;
  else {
    section.classList.remove("completed-tasks-view");
    section.classList.add("pending-tasks-view");
  }
});

completedBtn.addEventListener("click", function () {
  if (section.classList.contains("completed-tasks-view")) return;
  else {
    section.classList.remove("pending-tasks-view");
    section.classList.add("completed-tasks-view");
  }
});

form.addEventListener("submit", function (dets) {
  dets.preventDefault();
  let title = taskTitle.value;

  let createdAt = new Date();

  const hours = createdAt.getHours();
  const minutes = String(createdAt.getMinutes()).padStart(2, "0");

  const time = `${hours % 12 || 12}:${minutes} ${hours >= 12 ? "PM" : "AM"}`;

  const date = `${String(createdAt.getDate()).padStart(2, "0")}/${String(createdAt.getMonth() + 1).padStart(2, "0")}/${createdAt.getFullYear()}`;

  createdAt = `${time} ${date}`;

  pendingTasks.push({
    taskTitle: title,
    createdAt,
  });

  let task = document.createElement("div");
  task.classList.add("task");

  let inner = `
  <h2 class="task-title">${title}</h2>
              <small class="date">${createdAt}</small>

              <div class="btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 458.5 458.5" width="24" height="24" fill="currentColor">
                  <path
                    d="M382.078 57.069h-89.78C289.128 25.075 262.064 0 229.249 0S169.37 25.075 166.2 57.069H76.421c-26.938 0-48.854 21.916-48.854 48.854 0 26.125 20.613 47.524 46.429 48.793V399.5c0 32.533 26.467 59 59 59h192.508c32.533 0 59-26.467 59-59V154.717c25.816-1.269 46.429-22.668 46.429-48.793 0-26.939-21.916-48.855-48.855-48.855zM229.249 30c16.244 0 29.807 11.673 32.76 27.069h-65.52C199.442 41.673 213.005 30 229.249 30zM354.503 399.501c0 15.991-13.009 29-29 29H132.995c-15.991 0-29-13.009-29-29V154.778c12.244 0 240.932 0 250.508 0v244.723zM382.078 124.778c-3.127 0-302.998 0-305.657 0-10.396 0-18.854-8.458-18.854-18.854S66.025 87.07 76.421 87.07h305.657c10.396 0 18.854 8.458 18.854 18.854s-8.457 18.854-18.854 18.854z"
                  />
                  <path d="M229.249 392.323c8.284 0 15-6.716 15-15V203.618c0-8.284-6.715-15-15-15-8.284 0-15 6.716-15 15v173.705c0 8.284 6.716 15 15 15z" />
                  <path d="M306.671 392.323c8.284 0 15-6.716 15-15V203.618c0-8.284-6.716-15-15-15s-15 6.716-15 15v173.705c0 8.284 6.716 15 15 15z" />
                  <path d="M151.828 392.323c8.284 0 15-6.716 15-15V203.618c0-8.284-6.716-15-15-15-8.284 0-15 6.716-15 15v173.705c0 8.284 6.716 15 15 15z" />
                </svg>
              </div>`;

  task.innerHTML = inner;

  pendingPenal.appendChild(task);
});

let allTaskDoneBtns = document.querySelectorAll(".task .btn");
allTaskDoneBtns.forEach((btn) => {
  btn.addEventListener("click", function (dets) {
    let task = dets.target.closest(".task");
    console.log(task);

    if (pendingPenal.contains(task)) {
      completedPenal.appendChild(task);
    } else {
      completedPenal.removeChild(task);
    }
  });
});
