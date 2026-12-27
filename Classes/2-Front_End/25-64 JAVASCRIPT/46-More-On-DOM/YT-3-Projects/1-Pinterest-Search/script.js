// Ek array hoga , jisme objects honge, hr object me data hoga, link of image, and a name
// Un images ko show krna hai,

const container = document.querySelector(".container");
const overlay = document.querySelector(".overlay");
const input = document.querySelector("#searchinput");
const searchData = document.querySelector(".searchdata");

var arr = [
  {
    name: "Petals of roses",
    image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=3786&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Animals of town",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "the crowd of city",
    image: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=3872&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "fruits of planet",
    image: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?q=80&w=3764&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "orange peeled",
    image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=3337&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "web design",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "apple juice",
    image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Ice world painting",
    image: "https://images.unsplash.com/photo-1797975657397-d8097be809d3?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "sunset image",
    image: "https://images.unsplash.com/photo-1791534837966-2a7b42afc33e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Japan Under Sea Wooden Structure",
    image: "https://images.unsplash.com/photo-1796938450696-d576fb8eac11?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

function showTheCards() {
  let clutter = "";
  arr.forEach((obj) => {
    clutter += `
        <div class="box">
            <img class="cursor-pointer" src="${obj.image}" alt="image">
            <div class="caption">Lorem ipsum </div>
        </div>`;
  });

  container.innerHTML = clutter;
}
showTheCards();

function handleSearchFunctionality() {
  input.addEventListener("focus", () => {
    overlay.style.display = "block";
  });

  input.addEventListener("blur", () => {
    overlay.style.display = "none";
    searchData.style.display = "none";
    searchData.innerHTML = "";
  });

  input.addEventListener("input", () => {
    let inputValue = input.value.trim().toLowerCase();
    if (inputValue === "") {
      searchData.style.display = "none";
      searchData.innerHTML = "";
      return;
    }

    const filteredArray = arr.filter((obj) => obj.name.toLowerCase().includes(inputValue));
    let clutter = "";
    filteredArray.forEach((obj) => {
      clutter += `<div class="res flex px-8 py-3">
            <i class="ri-search-line font-semibold mr-5"></i>
            <h3 class="font-semibold">${obj.name}</h3>
        </div>`;
    });

    searchData.style.display = "block";
    searchData.innerHTML = clutter;
  });
}
handleSearchFunctionality();
