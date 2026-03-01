const API_URL = "https://fakestoreapi.com/products";

let allProducts = [];
let cart = [];

const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");



async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    allProducts = data;                                      // Fetch products from API
    renderProducts(allProducts);

  } catch (error) {
    console.log("Error fetching products:", error);
  }
}



function renderProducts(products) {

  productsContainer.innerHTML = "";

  products.map(product => {

    const card = document.createElement("div");
    card.className = "card";

    const image = document.createElement("img");
    image.src = product.image;

    const title = document.createElement("h4");
    title.textContent = product.title;

    const price = document.createElement("p");                      // Render products
    price.textContent = "₹ " + product.price;

    const category = document.createElement("p");
    category.textContent = "Category: " + product.category;

    const rating = document.createElement("p");
    rating.textContent = "Rating: " + product.rating.rate;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", function () {
      addToCart(product);
    });

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(category);
    card.appendChild(rating);
    card.appendChild(button);

    productsContainer.appendChild(card);
  });
}


function addToCart(product) {

  const exists = cart.some(item => item.id === product.id);

  if (exists) {

    const item = cart.find(item => item.id === product.id);     // Add to cart

    item.quantity++;

  } else {

    cart.push({
      ...product,
      quantity: 1
    });

  }

  updateCartCount();

  alert("Product Added Successfully");
}



function updateCartCount() {
  cartCount.textContent = `Cart (${cart.length})`;             // Update cart count
}



searchInput.addEventListener("input", function () {

  const value = searchInput.value.toLowerCase();

  const filtered = allProducts.filter(product =>              // Search
    product.title.toLowerCase().includes(value)
  );

  renderProducts(filtered);

});



categorySelect.addEventListener("change", function () {

  const value = categorySelect.value;

  if (value === "all") {
    renderProducts(allProducts);                         // Category filter
  }
  else {

    const filtered = allProducts.filter(product =>
      product.category === value
    );

    renderProducts(filtered);
  }

});

fetchProducts();