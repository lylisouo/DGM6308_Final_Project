export class MysteryBox {
    constructor(containerId, onAddToCart) {
      this.container  = document.getElementById(containerId);
      this.onAddToCart = onAddToCart;
      this.allItems   = [];
      this.revealed   = null;
      this.isOpening  = false;
  
      // Draw the initial box on the page
      this.render();
    }

    setItems(categories) {
        this.allItems = [];
        for (var i = 0; i < categories.length; i++) {
            for (var j = 0; j < categories[i].items.length; j++) {
                this.allItems.push(categories[i].items[j]);
      }
    }
    }
    render() {
        // Clear everything inside the container
        this.container.innerHTML = "";
    
        // Title
        var title = document.createElement("h3");
        title.className = "mystery-title";
        title.textContent = "🎁 Mystery Box";
        this.container.appendChild(title);
    
        // Subtitle
        var subtitle = document.createElement("p");
        subtitle.className = "mystery-subtitle";
        subtitle.textContent = "Open the box to discover a random dish!";
        this.container.appendChild(subtitle);
    
        // The box itself (the big emoji that shakes)
        var box = document.createElement("div");
        box.className = "mystery-box-icon";
        box.id = "mystery-box-icon";
        box.textContent = "🎁";
        this.container.appendChild(box);
    
        // Open button
        var openBtn = document.createElement("button");
        openBtn.className = "mystery-open-btn";
        openBtn.id = "mystery-open-btn";
        openBtn.textContent = "🎲 Open Mystery Box!";
    
        // addEventListener: listen for user click
        openBtn.addEventListener("click", () => {
          this.open();
        });
        this.container.appendChild(openBtn);
    
        // Result area (hidden at first, shows the revealed dish)
        var result = document.createElement("div");
        result.className = "mystery-result";
        result.id = "mystery-result";
        this.container.appendChild(result);
    
        // Save references can update them later
        this.boxEl    = box;
        this.btnEl    = openBtn;
        this.resultEl = result;
      }
    
    // Open Mystery Box
    // Shaking animation of "❓" Emoji
    // Use a Promise to say "wait for the shake to finish, then show the result."
    open() {
    // Don't open if already opening, or if no items are loaded yet
        if (this.isOpening) return;
        if (this.allItems.length === 0) return;

        this.isOpening = true;
        this.btnEl.disabled = true;
        this.resultEl.innerHTML = "";

    // Pick a random dish
    var randomIndex = Math.floor(Math.random() * this.allItems.length);
    var dish = this.allItems[randomIndex];

    // Save the revealed dish so "Add to Cart" can use it
    this.revealed = dish;

    this.boxEl.textContent = "❓";
    this.boxEl.classList.add("shake"); // css

    // Promise for the animation delay
    // Create a new Promise. Inside it, use setTimeout to wait 1 second
    // After 1 second, call resolve() to signal "animation is done."

    var self = this;  // save "this" because inside setTimeout, "this" changes

    var shakePromise = new Promise(function (resolve) {
      setTimeout(function () {
        resolve();
      }, 1000);
    });

    // ── .then() runs after the Promise is fulfilled ──────────────
    // This is where dish reveals
    shakePromise.then(function () {
      // Stop the shake animation
      self.boxEl.classList.remove("shake");

      // Change emoji to the dish's emoji
      self.boxEl.textContent = dish.emoji;

      // Build the result HTML, shows the dish name, price, and an "Add to Cart" button
      self.resultEl.innerHTML =
        '<div class="mystery-dish-name">' + dish.emoji + " " + dish.name + '</div>' +
        '<div class="mystery-dish-price">' + dish.formattedPrice() + '</div>' +
        '<button class="mystery-add-btn" id="mystery-add-btn">Add to Cart 🛒</button>';

      // Add click listener to the "Add to Cart" button
      var addBtn = document.getElementById("mystery-add-btn");
      addBtn.addEventListener("click", function () {
        // Call the callback function passed from main.js
        self.onAddToCart(self.revealed);

        // Confirmation
        addBtn.textContent = "✅ Added!";
        addBtn.disabled = true;
      });

      // Re-enable the open button so user can open another box
      self.isOpening = false;
      self.btnEl.disabled = false;
      self.btnEl.textContent = "🎲 Open Another Box!";
    });
  }
}