// All page rendering code lives here.

export function renderMenu(categories, cart, onUpdate) {
    var grid = document.getElementById("menu-grid");
  
    grid.innerHTML = ""; // Clear old content
  
    // Loop through each category 
    for (var i = 0; i < categories.length; i++) {
      var cat = categories[i];
  
      // Create a heading for this category
      var heading = document.createElement("h3");
      heading.className = "category-heading";
      heading.textContent = cat.name;
      grid.appendChild(heading);
  
      // Create a row to hold the dish cards
      var row = document.createElement("div");
      row.className = "menu-row";
  
      // Adding information to the grids
      for (var j = 0; j < cat.items.length; j++) {
        var item = cat.items[j];
  
        // Create a card for this dish
        var card = document.createElement("div");
        card.className = "menu-card";
  
        // Set the card's visual content
        card.innerHTML =
          '<div class="card-emoji">' + item.emoji + '</div>' +
          '<div class="card-info">' +
          '  <div class="card-name">' + item.name + '</div>' +
          '</div>' +
          '<div class="card-price">' + item.formattedPrice() + '</div>' +
          '<button class="add-btn" aria-label="Add ' + item.name + '">＋</button>';
  
        // addEventListener: listen for click on this card
        // When user clicks anywhere on the card, add the dish to cart.
        // Citation: MDN — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures
        // Reference for understanding closures in loops.
        addClickToCard(card, item, cart, onUpdate);
  
        row.appendChild(card);
      }
  
      grid.appendChild(row);
    }
  }
  
  // Helper function: add a click listener to one card.
  // This exists to create a separate "scope" for each item.
  function addClickToCard(card, item, cart, onUpdate) {
    card.addEventListener("click", function (evt) {
      // evt is the Event object
      // evt.target is the actual element that was clicked.
      // .closest() walks up the DOM tree to find a matching parent.
      var btn = evt.target.closest(".add-btn, .menu-card");
      if (!btn) return;
  
      // Add this item to the cart and refresh the display
      cart.addItem(item);
      onUpdate();
  
      // Brief flash animation of card after added dishes to cart.
      // Add a CSS class, remove it after 300ms
      card.classList.add("added");
      setTimeout(function () {
        card.classList.remove("added");
      }, 300);
    });
  }
  
  // Render the cart sidebar
  // Called every time the cart changes, to redraw the entire sidebar.
  
  export function renderCart(cart, onUpdate) {
    var list       = document.getElementById("cart-items");
    var subtotalEl = document.getElementById("cart-subtotal");
    var taxEl      = document.getElementById("cart-tax");
    var totalEl    = document.getElementById("cart-total");
    var emptyMsg   = document.getElementById("cart-empty");
    var placeBtn   = document.getElementById("place-order-btn");
  
    // Clear the old cart list
    list.innerHTML = "";
  
    if (cart.isEmpty()) {
      emptyMsg.hidden   = false;
      placeBtn.disabled = true;
    } else {
      emptyMsg.hidden   = true;
      placeBtn.disabled = false;
  
      // Loop through each item in the cart
      for (var i = 0; i < cart.entries.length; i++) {
        var entry = cart.entries[i];
  
        var li = document.createElement("li");
        li.className = "cart-entry";
  
        // Ternary operator (? :):
        // condition ? value_if_true : value_if_false
        // If quantity > 1, show "×2"; otherwise show nothing
        var qtyLabel = entry.qty > 1 ? " ×" + entry.qty : "";
  
        li.innerHTML =
          '<span class="entry-name">' + entry.item.emoji + " " +
            entry.item.name + qtyLabel + '</span>' +
          '<span class="entry-price">$' +
            (entry.item.price * entry.qty).toFixed(2) + '</span>' +
          '<button class="remove-btn" data-id="' + entry.item.id +
            '" aria-label="Remove ' + entry.item.name + '">－</button>';
  
        // Add click listener to the remove button
        addRemoveListener(li, entry.item.id, cart, onUpdate);
  
        list.appendChild(li);
      }
    }
  
    // Update the price totals
    subtotalEl.textContent = "$" + cart.subtotal().toFixed(2);
    taxEl.textContent      = "$" + cart.tax().toFixed(2);
    totalEl.textContent    = "$" + cart.total().toFixed(2);
  }
  
  // Helper: add remove-button click listener (avoids closure issue with var)
  function addRemoveListener(li, itemId, cart, onUpdate) {
    var btn = li.querySelector(".remove-btn");
    btn.addEventListener("click", function () {
      cart.removeItem(itemId);
      onUpdate();
    });
  }
  
  // Show the order confirmation （pop up)  
  export function showConfirmation(order) {
    var modal   = document.getElementById("confirm-modal");
    var numEl   = document.getElementById("confirm-number");
    var itemsEl = document.getElementById("confirm-items");
    var totalEl = document.getElementById("confirm-total");
    var timeEl  = document.getElementById("confirm-time");
  
    numEl.textContent   = "#" + order.orderNumber;
    totalEl.textContent = "$" + order.total.toFixed(2);
    timeEl.textContent  = order.placedAt;
  
    // Render each item in the order
    itemsEl.innerHTML = "";
    for (var i = 0; i < order.entries.length; i++) {
      var e = order.entries[i];
      var li = document.createElement("li");
      // Ternary operator: show "×2" only when qty > 1
      var qtyStr = e.qty > 1 ? " ×" + e.qty : "";
      li.textContent = e.name + qtyStr + " — $" + (e.price * e.qty).toFixed(2);
      itemsEl.appendChild(li);
    }
  
    // Show the modal (add "visible" class so CSS changes display to flex)
    modal.classList.add("visible");
  }