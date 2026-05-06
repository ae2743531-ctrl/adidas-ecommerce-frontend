// =============================
// PRODUCTOS
// =============================

const productsData = [
  {
    id: 1,
    name: "Playera Adidas Negra",
    price: 499.99,
    image: "img/Productos/playera_d.jpg",
    alt: "Playera negra Adidas",
    category: "ropa",
    description: "Playera deportiva cómoda, ligera y perfecta para entrenar.",
  },
  {
    id: 2,
    name: "Tenis Adidas SAMBA OG",
    price: 2299.99,
    image: "img/Productos/SAMBA OG.jpeg",
    alt: "Tenis Adidas SAMBA OD",
    category: "calzado",
    description: "Ligereza y comodidad para moverte con dinamismo día tras día.",
  },
  {
    id: 3,
    name: "Sudadera Adidas Z.N.E.",
    price: 1149.99,
    image: "img/Productos/SUDADERA Z.N.E.jpeg",
    alt: "Sudadera Adidas Z.N.E.",
    category: "ropa",
    description: "Sudadera con gorro adidas y cierre frontal.",
  },
  {
    id: 4,
    name: "Chamarra Adidas Deportiva FIREBRID",
    price: 2299.99,
    image: "img/Productos/FIREBIRD ADILENIUM.jpeg",
    alt: "Chamarra deportiva Adidas",
    category: "ropa",
    description: "Chamarra deportiva firebrid adilenium de denim.",
  },
];

const offersData = [
  {
    id: 101,
    name: "Tenis Adidas LIGTHBLAZE Oferta",
    price: 999.99,
    oldPrice: 1499.99,
    image: "img/Productos/LIGHTBLAZE.jpeg",
    alt: "Tenis Adidas en oferta",
    discount: "30%",
    category: "ofertas",
    description: "Malla transpirable con acolchado, amortiguacíon y look versátil.",
  },
  {
    id: 102,
    name: "Sudadera Adidas ESSENTIALS Oferta",
    price: 1099.99,
    oldPrice: 1299.99,
    image: "img/Productos/ESSENTIALS 3 FRANJAS.jpeg",
    alt: "Sudadera Adidas en oferta",
    discount: "20%",
    category: "ofertas",
    description: "Playera deportiva cómoda, ligera y perfecta para entrenar.",
  },
];

// =============================
// SELECTORES
// =============================

const productsContainer = document.getElementById("products");
const offersContainer = document.getElementById("offersProducts");
const filterButtons = document.querySelectorAll(".filter__btn");
const searchInput = document.getElementById("searchInput");
const contactForm = document.getElementById("contactForm");
const icon = document.getElementById("icon");
const shop = document.querySelector(".cart");

const cart = document.getElementById("cart");
const cartItemsContainer = cart.querySelector(".cart__items");
const count = document.getElementById("count");
const cartTotal = document.getElementById("cartTotal");
const buyBtn = document.querySelector(".remove__item");

const nav = document.getElementById("nav");
const openInfo = document.querySelector(".openInfo");
const closeInfo = document.querySelector(".nave__close");

let cartProducts = JSON.parse(localStorage.getItem("cart")) || [];
let currentCategory = "all";

const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalAddBtn = document.getElementById("modalAddBtn");

let selectedProduct = null;



// =============================
// RENDERIZAR PRODUCTOS
// =============================

function renderProducts(category = "all", searchText = "") {
  productsContainer.innerHTML = "";

  let filteredProducts =
    category === "all"
      ? productsData
      : productsData.filter((product) => product.category === category);

  if (searchText !== "") {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  if (filteredProducts.length === 0) {
    productsContainer.innerHTML = `
      <p class="products__empty">No se encontraron productos.</p>
    `;
    return;
  }

  filteredProducts.forEach((product) => {
    const article = document.createElement("article");
    article.classList.add("product");

    article.innerHTML = `
      <img 
        class="product__img" 
        src="${product.image}" 
        alt="${product.alt}"
      />

      <h3 class="product__title">${product.name}</h3>

      <p class="cost">$${product.price.toFixed(2)}</p>

      <button class="product__btn addCar" type="button" data-id="${product.id}">
        Agregar al carrito
      </button>

      <button class="product__btn product__details" type="button" data-id="${product.id}">
        Ver detalles
      </button>
    `;

    productsContainer.appendChild(article);
  });
}
// =============================
// LOCAL STORAGE
// =============================

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cartProducts));
}

// =============================
// RENDERIZAR CARRITO
// =============================

function renderCart() {
  cartItemsContainer.innerHTML = "";

  cartProducts.forEach((product) => {
    const item = document.createElement("article");
    item.classList.add("cart__item");

    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="cart__img">
      <h3 class="cart__name">${product.name}</h3>
      <p class="cart__price">$${product.price.toFixed(2)}</p>

      <div class="cart__controls">
        <button class="decrease" type="button" data-id="${product.id}">-</button>
        <span class="prod">${product.quantity}</span>
        <button class="increase" type="button" data-id="${product.id}">+</button>
      </div>

      <button class="delete" type="button" data-id="${product.id}">
        Quitar
      </button>
    `;

    cartItemsContainer.appendChild(item);
  });

  updateCounter();
  updateTotal();
  saveCart();
}

// =============================
// CONTADOR
// =============================

function updateCounter() {
  const total = cartProducts.reduce((acc, product) => {
    return acc + product.quantity;
  }, 0);

  count.textContent = total;
}

// =============================
// AGREGAR PRODUCTO
// =============================

function addToCart(id) {
  const product = productsData.find((item) => item.id === id);
  const existingProduct = cartProducts.find((item) => item.id === id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cartProducts.push({
      ...product,
      quantity: 1,
    });
  }

  renderCart();
}

// =============================
// MODIFICAR CARRITO
// =============================

function increaseQuantity(id) {
  const product = cartProducts.find((item) => item.id === id);

  if (product) {
    product.quantity++;
  }

  renderCart();
}

function decreaseQuantity(id) {
  const product = cartProducts.find((item) => item.id === id);

  if (!product) return;

  if (product.quantity > 1) {
    product.quantity--;
  } else {
    cartProducts = cartProducts.filter((item) => item.id !== id);
  }

  renderCart();
}

function deleteProduct(id) {
  cartProducts = cartProducts.filter((item) => item.id !== id);
  renderCart();
}

function clearCart() {
  cartProducts = [];
  renderCart();
}

function updateTotal() {
  const total = cartProducts.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);

  cartTotal.textContent = `$${total.toFixed(2)}`;
}

// =============================
// OFFERS
// =============================
function renderOffers(products = offersData) {
  offersContainer.innerHTML = "";

  if (products.length === 0) {
    offersContainer.innerHTML = `
      <p class="products__empty">No se encontraron ofertas.</p>
    `;
    return;
  }

  products.forEach((product) => {
    const article = document.createElement("article");
    article.classList.add("product", "offer");

    article.innerHTML = `
      <span class="offer__discount">-${product.discount}</span>

      <img 
        class="product__img" 
        src="${product.image}" 
        alt="${product.alt}"
      />

      <h3 class="product__title">${product.name}</h3>

      <p class="offer__old-price">$${product.oldPrice.toFixed(2)}</p>
      <p class="cost">$${product.price.toFixed(2)}</p>

      <button class="product__btn addOffer" type="button" data-id="${product.id}">
        Agregar al carrito
      </button>

      <button class="product__btn product__details" type="button" data-id="${product.id}">
        Ver detalles
      </button>
    `;

    offersContainer.appendChild(article);
  });
}

function addOfferToCart(id) {
  const product = offersData.find((item) => item.id === id);
  const existingProduct = cartProducts.find((item) => item.id === id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cartProducts.push({
      ...product,
      quantity: 1,
    });
  }

  renderCart();
}

//==============================
// función para filtrar
//==============================
function filterProducts(category) {
  currentCategory = category;
  searchInput.value = "";

  if (category === "ofertas") {
    productsContainer.innerHTML = "";
    document.getElementById("offers").style.display = "block";
    renderOffers();
    return;
  }

  document.getElementById("offers").style.display = "none";
  renderProducts(category);
}

// =============================
// modal productos
// =============================

function getProductById(id) {
  return (
    productsData.find((product) => product.id === id) ||
    offersData.find((product) => product.id === id)
  );
}

function openProductModal(id) {
  const product = getProductById(id);

  if (!product) return;

  selectedProduct = product;

  modalImg.src = product.image;
  modalImg.alt = product.alt;
  modalTitle.textContent = product.name;
  modalDescription.textContent = product.description;
  modalPrice.textContent = `$${product.price.toFixed(2)}`;

  productModal.classList.add("show");
}

function closeProductModal() {
  productModal.classList.remove("show");
  selectedProduct = null;
}

// =============================
// EVENTOS
// =============================

productsContainer.addEventListener("click", (event) => {
  const id = Number(event.target.dataset.id);

  if (event.target.classList.contains("addCar")) {
    addToCart(id);
  }

  if (event.target.classList.contains("product__details")) {
    openProductModal(id);
  }
});

offersContainer.addEventListener("click", (event) => {
  const id = Number(event.target.dataset.id);

  if (event.target.classList.contains("addOffer")) {
    addOfferToCart(id);
  }

  if (event.target.classList.contains("product__details")) {
    openProductModal(id);
  }
});

cartItemsContainer.addEventListener("click", (event) => {
  const id = Number(event.target.dataset.id);

  if (event.target.classList.contains("increase")) {
    increaseQuantity(id);
  }

  if (event.target.classList.contains("decrease")) {
    decreaseQuantity(id);
  }

  if (event.target.classList.contains("delete")) {
    deleteProduct(id);
  }
});

buyBtn.addEventListener("click", () => {
  if (cartProducts.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  alert("Gracias por tu compra");
  clearCart();
});

icon.addEventListener("click", () => {
  shop.classList.toggle("show");
});

openInfo.addEventListener("click", () => {
  nav.classList.add("show");
});

closeInfo.addEventListener("click", () => {
  nav.classList.remove("show");
});

//==============================
// Buscador Productos
//==============================

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.trim();

  if (currentCategory === "ofertas") {
    const filteredOffers = offersData.filter((product) =>
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    renderOffers(filteredOffers);
    return;
  }

  renderProducts(currentCategory, searchText);
});

// =============================
// contacto
// =============================

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  alert("Gracias por contactarnos. Te responderemos pronto.");

  contactForm.reset();
});


//==============================
// evento de filtros
//==============================

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterProducts(category);
  });
});

// =============================
// INICIAR APP
// =============================

renderProducts();
document.getElementById("offers").style.display = "none";
renderCart();

// renderProducts();
// renderOffers();
// renderCart();

// =============================
// evento modal
// =============================

modalClose.addEventListener("click", closeProductModal);

productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    closeProductModal();
  }
});

modalAddBtn.addEventListener("click", () => {
  if (!selectedProduct) return;

  if (selectedProduct.category === "ofertas") {
    addOfferToCart(selectedProduct.id);
  } else {
    addToCart(selectedProduct.id);
  }

  closeProductModal();
});