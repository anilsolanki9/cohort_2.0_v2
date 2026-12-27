// Show real products
// Show Real Popular products
// On click of product Add btn add to the cart
const productsContainer = document.querySelector(".products");
const popularProductsContainer = document.querySelector(".populars");
const cartIcon = document.querySelector(".carticon");
const cartContainer = document.querySelector(".cartexpnd");

let products = [
  {
    name: "Nike Shoes",
    headline: "Step into style and comfort",
    price: 1500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Apple Watch",
    headline: "Smart technology on your wrist",
    price: 10000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1099&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMJA3fDA%3D",
  },
  {
    name: "Ray-Ban Goggles",
    headline: "See the world in style",
    price: 6000,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Makeup Products",
    headline: "Enhance your beauty, effortlessly",
    price: 3500,
    image: "https://plus.unsplash.com/premium_photo-1684407616442-8d5a1b7c978e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Pink de Chanel",
    headline: "A fragrance that defines elegance",
    price: 7999,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Coffee Mug",
    headline: "Make every coffee moment special",
    price: 100,
    image: "https://plus.unsplash.com/premium_photo-1681711647066-ef84575c0d95?q=80&w=700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Sneakers",
    headline: "Make every step a statement",
    price: 1999,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Hair Serum",
    headline: "Nourish your hair with every drop",
    price: 699,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Automatic Watch",
    headline: "Timeless design, precise movement",
    price: 3699,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Night Eye Cream",
    headline: "Wake up to refreshed, radiant eyes",
    price: 1000,
    image: "https://images.unsplash.com/photo-1620917669809-1af0497965de?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Headphones",
    headline: "Immerse yourself in every beat",
    price: 2500,
    image: "https://images.unsplash.com/photo-1505740106531-4243f3831c78?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

let popular = [
  {
    name: "Makeup Products",
    headline: "Enhance your beauty, effortlessly",
    price: 3500,
    image: "https://plus.unsplash.com/premium_photo-1684407616442-8d5a1b7c978e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Pink de Chanel",
    headline: "A fragrance that defines elegance",
    price: 7999,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Coffee Mug",
    headline: "Make every coffee moment special",
    price: 100,
    image: "https://plus.unsplash.com/premium_photo-1681711647066-ef84575c0d95?q=80&w=700&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Sneakers",
    headline: "Make every step a statement",
    price: 1999,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Hair Serum",
    headline: "Nourish your hair with every drop",
    price: 699,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Automatic Watch",
    headline: "Timeless design, precise movement",
    price: 3699,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Night Eye Cream",
    headline: "Wake up to refreshed, radiant eyes",
    price: 1000,
    image: "https://images.unsplash.com/photo-1620917669809-1af0497965de?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Headphones",
    headline: "Immerse yourself in every beat",
    price: 2500,
    image: "https://images.unsplash.com/photo-1505740106531-4243f3831c78?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

let cart = [];

function addProducts() {
  let clutter = "";
  products.forEach((product, idx) => {
    clutter += `
  <div class="product min-w-[18rem] rounded-xl p-2 bg-white">
    <div class="image h-[13rem] bg-zinc-200 rounded-xl overflow-hidden">
      <img class="w-full h-full object-cover object-center" src="${product.image}" />
    </div>
    <div class="data w-full px-2 py-5">
      <h1 class="font-semibold text-xl leading-none tracking-tight">${product.name}</h1>
      <div class="flex justify-between w-full items-center mt-2">
        <div class="w-3/4 text-wrap">
          <h3 class="font-semibold opacity-20">${product.headline}</h3>
          <h4 class="font-semibold mt-2">$${product.price}</h4>
        </div>
        <button data-index="${idx}" class="add mt-10 w-10 h-10 rounded-full shader text-yellow-400"><i class="ri-add-line pointer-events-none"></i></button>
      </div>
    </div>
  </div>
        `;
  });

  productsContainer.innerHTML = clutter;
}
addProducts();

function addPopularProducts() {
  let clutter = "";
  popular.forEach((product) => {
    clutter += ` 
    <div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] max-w-[400px] flex-shrink-0">
      <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
        <img
          class="w-full h-full object-cover"
          src="${product.image}"
          alt=""
        />
      </div>
      <div class="data py-2 w-full">
        <h1 class="leading-none font-semibold">${product.name}</h1>
        <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${product.headline}</h4>
        <h4 class="mt-3 font-semibold text-zinc-500">$${product.price}</h4>
      </div>
    </div>`;

    popularProductsContainer.innerHTML = clutter;
  });
}
addPopularProducts();

function addToCart() {
  productsContainer.addEventListener("click", (dets) => {
    if (dets.target.classList.contains("add")) {
      cart.push(products[dets.target.dataset.index]);
    }
  });
}
addToCart();

function showCart() {
  cartIcon.addEventListener("click", () => {
    console.log();
    if (cartContainer.style.display === "none") {
      cartContainer.style.display = "block";
    } else {
      cartContainer.style.display = "none";
    }

    let clutter = "";
    cart.forEach((product) => {
      clutter += `
        <div class="flex gap-2 bg-white p-2 rounded-lg">
          <div class="w-10 h-10 flex-shrink-0 rounded-lg bg-red-500 overflow-hidden">
            <img class="w-full h-full object-cover" src="${product.image}" />
          </div>
          <div>
            <h3 class="font-semibold">${product.name}</h3>
            <h5 class="text-sm font-semibold opacity-80">$${product.price}</h5>
          </div>
        </div>      
      `;
    });

    cartContainer.innerHTML = clutter;
  });
}
showCart();
