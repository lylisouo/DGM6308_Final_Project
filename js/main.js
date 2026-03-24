// Entry point: connects all the pieces together.

// Import from other files
import { Cart }       from "./Cart.js";
import { MysteryBox } from "./MysteryBox.js";
import { fetchMenu }  from "./api.js";
import { renderMenu, renderCart, showConfirmation } from "./ui.js";

// Initialize a new cart
var cart = new Cart();

// Call back function 
var mysteryBox = new MysteryBox("mystery-container", function (dish) {
  cart.addItem(dish);
  refreshCart();
});

async function init() {
  var statusEl = document.getElementById("menu-status");

  try {
    statusEl.textContent = "Loading menu…";

    // "await" pauses here until fetchMenu() finishes (it makes a network request)
    var categories = await fetchMenu();

    // Success then clear the loading message
    statusEl.textContent = "";

    // Give the mystery box all the menu items so it can pick random one
    mysteryBox.setItems(categories);

    // Render the menu on the page
    renderMenu(categories, cart, refreshCart);
    refreshCart();

  } catch (err) {
    // Network error — show an error message
    statusEl.textContent = "⚠️ Could not load menu: " + err.message;
    statusEl.style.color = "var(--error)";
  }
}

// Refresh the cart display
function refreshCart() {
  renderCart(cart, refreshCart);
}

// Place Order button
var placeBtn = document.getElementById("place-order-btn");

placeBtn.addEventListener("click", function () {
  try {
    // cart.placeOrder() creates an order snapshot and clears the cart.
    // If the cart is empty, it throws an Error (caught below).
    var order = cart.placeOrder();
    refreshCart();
    showConfirmation(order);
  } catch (err) {
    // Show the error message for 3 seconds, then hide it
    var errEl = document.getElementById("cart-error");
    errEl.textContent = err.message;
    errEl.hidden = false;
    setTimeout(function () {
      errEl.hidden = true;
    }, 3000);
  }
});

// Close the confirmation modal
var closeBtn = document.getElementById("confirm-close");
var modal    = document.getElementById("confirm-modal");

closeBtn.addEventListener("click", function () {
  modal.classList.remove("visible");
  refreshCart();
});

// Also close when clicking the dark background (outside the white box).
modal.addEventListener("click", function (evt) {
  if (evt.target?.id === "confirm-modal") {
    modal.classList.remove("visible");
  }
});

// Start

init();
