
const menuItems = [
  {
    name: "Chicken Burger",
    price: 8500,
    image: "Images/Suya.jpg"
  },

  {
    name: "Jollof Rice",
    price: 7000,
    image: "Images/Jollof.jpg"
  },

  {
    name: "Pizza",
    price: 12000,
    image: "Images/Beans.jpg"
  },

  {
    name: "Grilled Chicken",
    price: 10000,
    image: "Images/Chicken.jpg"
  }
];


// =========================================
// DISPLAY MENU
// =========================================

let menuHTML = "";

menuItems.forEach((item, index) => {

  menuHTML += `
    <div class="food-card">

      <img src="${item.image}" alt="${item.name}" loading="lazy">

      <h3>${item.name}</h3>

      <p>₦${item.price.toLocaleString()}</p>

      <button class="add-to-cart"
        onclick="addToCart(${index}, this)">
        Add to Cart
      </button>

      <button class="order-now"
        onclick="orderNow(${index})">
        Order Now
      </button>

    </div>
  `;

});

document.querySelector(".js-menu-gallery").innerHTML = menuHTML;


// =========================================
// CART FUNCTIONS
// =========================================

function getCart() {

  return JSON.parse(localStorage.getItem("majesticCart")) || [];

}


function saveCart(cart) {

  localStorage.setItem("majesticCart", JSON.stringify(cart));

}


// =========================================
// FLOATING CART
// =========================================

const floatingCart = document.querySelector(".js-floating-cart");
const cartCount = document.querySelector(".js-cart-count");


// Cart visibility is intentionally not restored
// from localStorage when the page first loads.

let cartActivated = false;


function updateCartDisplay() {

  let cart = getCart();

  let totalItems = cart.reduce((total, item) => {

    return total + (item.quantity || 1);

  }, 0);

  cartCount.textContent = totalItems;

  if (cartActivated && totalItems > 0) {

    floatingCart.classList.add("visible");

  } else {

    floatingCart.classList.remove("visible");

  }

}


// =========================================
// ADD TO CART
// =========================================

function addToCart(index, button) {

  let cart = getCart();

  let selectedItem = menuItems[index];

  let existingItem = cart.find(item => 
    item.name === selectedItem.name
  );


  if (existingItem) {

    existingItem.quantity = (existingItem.quantity || 1) + 1;

  } else {

    cart.push({

      name: selectedItem.name,
      price: selectedItem.price,
      image: selectedItem.image,
      quantity: 1

    });

  }


  saveCart(cart);


  // Reveal floating cart only after Add to Cart

  cartActivated = true;

  updateCartDisplay();


  // Button feedback without alert

  let originalText = button.textContent;

  button.textContent = "Added ✓";

  button.classList.add("added");


  setTimeout(() => {

    button.textContent = originalText;

    button.classList.remove("added");

  }, 1200);

}


// =========================================
// ORDER NOW
// =========================================

function orderNow(index) {

  let selectedItem = menuItems[index];


  // Create a fresh cart containing only
  // the food selected through Order Now.

  let newCart = [

    {
      name: selectedItem.name,
      price: selectedItem.price,
      image: selectedItem.image,
      quantity: 1
    }

  ];


  saveCart(newCart);


  // Go straight to cart page

  window.location.href = "cart.html";

}


// =========================================
// HAMBURGER MENU
// =========================================

let ham = document.querySelector(".ham");
let nav = document.querySelector(".nav");

ham.addEventListener("click", () => {

  nav.classList.toggle("active");

  ham.textContent = nav.classList.contains("active")
    ? "✕"
    : "☰";

});


// =========================================
// INITIAL CART STATE
// =========================================

// Update the count internally, but do not show
// the floating cart on initial page load.

updateCartDisplay();
