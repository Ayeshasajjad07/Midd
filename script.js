const products = [
  {
    id: 1, name: "Margherita Pizza", category: "pizza",
    description: "Classic cheese, tomato sauce and fresh herbs.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80",
    tag: "Popular", prices: { Small: 699, Medium: 999, Large: 1299 }
  },
  {
    id: 2, name: "Pepperoni Pizza", category: "pizza",
    description: "Loaded with pepperoni and melted cheese.",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80",
    tag: "Best Seller", prices: { Small: 799, Medium: 1099, Large: 1399 }
  },
  {
    id: 3, name: "BBQ Chicken Pizza", category: "pizza",
    description: "Chicken, BBQ sauce, onion and mozzarella.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    tag: "Special", prices: { Small: 849, Medium: 1199, Large: 1499 }
  },
  {
    id: 4, name: "Cheese Lover Pizza", category: "pizza",
    description: "A rich combination of delicious cheeses.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600&q=80",
    tag: "Popular", prices: { Small: 799, Medium: 1149, Large: 1449 }
  },
  {
    id: 5, name: "Fajita Pizza", category: "pizza",
    description: "Spicy chicken, peppers and special sauce.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    tag: "Chef Choice", prices: { Small: 849, Medium: 1199, Large: 1499 }
  },
  {
    id: 6, name: "Veggie Pizza", category: "pizza",
    description: "Fresh vegetables, olives and mozzarella.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
    tag: "Fresh", prices: { Small: 699, Medium: 999, Large: 1299 }
  },
  {
    id: 7, name: "Crown Crust Pizza", category: "pizza",
    description: "A special crust filled with creamy cheese.",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80",
    tag: "Special", prices: { Small: 999, Medium: 1399, Large: 1699 }
  },
  {
    id: 8, name: "Spicy Tikka Pizza", category: "pizza",
    description: "Tikka chicken, green chilli and herbs.",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=600&q=80",
    tag: "Spicy", prices: { Small: 849, Medium: 1199, Large: 1499 }
  },
  {
    id: 9, name: "Classic Beef Burger", category: "burger",
    description: "Juicy beef patty with lettuce and cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    tag: "Best Seller", prices: { Regular: 599 }
  },
  {
    id: 10, name: "Crispy Chicken Burger", category: "burger",
    description: "Crispy chicken with creamy house sauce.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80",
    tag: "Popular", prices: { Regular: 549 }
  },
  {
    id: 11, name: "Zinger Burger", category: "burger",
    description: "Crunchy chicken fillet with spicy sauce.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=600&q=80",
    tag: "Favourite", prices: { Regular: 599 }
  },
  {
    id: 12, name: "Double Beef Burger", category: "burger",
    description: "Two beef patties with cheese and sauce.",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80",
    tag: "Special", prices: { Regular: 799 }
  },
  {
    id: 13, name: "BBQ Chicken Burger", category: "burger",
    description: "Grilled chicken with smoky BBQ flavour.",
    image: "https://images.unsplash.com/photo- burger-placeholder?auto=format&fit=crop&w=600&q=80",
    tag: "Chef Choice", prices: { Regular: 649 }
  },
  {
    id: 14, name: "Cheese Burger", category: "burger",
    description: "Classic burger with extra melted cheese.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    tag: "Popular", prices: { Regular: 599 }
  },
  {
    id: 15, name: "Grilled Chicken Burger", category: "burger",
    description: "Tender grilled chicken and fresh vegetables.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    tag: "Fresh", prices: { Regular: 649 }
  },
  {
    id: 16, name: "Flame Special Burger", category: "burger",
    description: "Our signature burger with special house sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    tag: "Flame Special", prices: { Regular: 749 }
  }
];

const deals = {
  pizza: {
    id: "deal-pizza", name: "Pizza Combo", size: "Deal",
    price: 1299, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80"
  },
  burger: {
    id: "deal-burger", name: "Burger Combo", size: "Deal",
    price: 899, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
  },
  family: {
    id: "deal-family", name: "Family Feast", size: "Deal",
    price: 2999, image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=400&q=80"
  }
};

let cart = [];
let activeFilter = "all";
let lastOrder = null;
let rewardPoints = Number(localStorage.getItem("flamebitePoints")) || 0;

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("rewardPoints").textContent = rewardPoints;

function money(amount) {
  return "Rs. " + amount.toLocaleString("en-PK");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();

  const filtered = products.filter(product => {
    const matchesCategory = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    productGrid.innerHTML = '<p class="no-results">No matching food items found. Try another search.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map(product => {
    const sizes = Object.keys(product.prices);
    const firstSize = sizes[0];
    const sizeOptions = sizes.map(size =>
      `<option value="${size}">${size} - ${money(product.prices[size])}</option>`
    ).join("");

    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy" width="600" height="400">
          <span class="product-tag">${product.tag}</span>
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-price" id="price-${product.id}">${money(product.prices[firstSize])}</div>
          <select class="size-select" id="size-${product.id}" aria-label="Choose size for ${product.name}">
            ${sizeOptions}
          </select>
          <button class="add-button" data-add="${product.id}">Add to Cart</button>
        </div>
      </article>
    `;
  }).join("");

  filtered.forEach(product => {
    const select = document.getElementById(`size-${product.id}`);
    select.addEventListener("change", () => {
      document.getElementById(`price-${product.id}`).textContent =
        money(product.prices[select.value]);
    });
  });

  productGrid.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => addProduct(Number(button.dataset.add)));
  });
}

function addProduct(id) {
  const product = products.find(item => item.id === id);
  const size = document.getElementById(`size-${id}`).value;
  const price = product.prices[size];
  const key = `${id}-${size}`;

  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      key, id, name: product.name, size,
      price, image: product.image, quantity: 1
    });
  }

  updateCart();
  showToast(`${product.name} added to cart`);
}

function addDeal(type) {
  const deal = deals[type];
  const existing = cart.find(item => item.key === deal.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...deal, key: deal.id, quantity: 1 });
  }

  updateCart();
  showToast(`${deal.name} added to cart`);
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 3000 ? 0 : 150;
  const discount = subtotal >= 5000 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + delivery - discount;

  document.getElementById("cartCount").textContent = count;
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("delivery").textContent = money(delivery);
  document.getElementById("discount").textContent = money(discount);
  document.getElementById("total").textContent = money(total);
  document.getElementById("checkoutTotal").textContent = `Order Total: ${money(total)}`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h4>${item.name}</h4>
          <p>${item.size} · ${money(item.price)}</p>
          <div class="quantity-controls">
            <button data-minus="${item.key}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${item.key}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-item" data-remove="${item.key}">Remove</button>
      </div>
    `).join("");
  }

  cartItems.querySelectorAll("[data-minus]").forEach(button => {
    button.addEventListener("click", () => changeQuantity(button.dataset.minus, -1));
  });

  cartItems.querySelectorAll("[data-plus]").forEach(button => {
    button.addEventListener("click", () => changeQuantity(button.dataset.plus, 1));
  });

  cartItems.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => {
      cart = cart.filter(item => item.key !== button.dataset.remove);
      updateCart();
    });
  });
}

function changeQuantity(key, amount) {
  const item = cart.find(product => product.key === key);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(product => product.key !== key);
  }
  updateCart();
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("searchInput").addEventListener("input", renderProducts);

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});

document.querySelectorAll(".deal-add").forEach(button => {
  button.addEventListener("click", () => addDeal(button.dataset.deal));
});

document.getElementById("dealButton").addEventListener("click", () => {
  document.querySelector(".deal-cards").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navbar").classList.toggle("show");
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navbar").classList.remove("show");
  });
});

const checkoutModal = document.getElementById("checkoutModal");

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Please add items to your cart first");
    return;
  }

  closeCart();
  document.getElementById("checkoutTotal").textContent =
    `Order Total: ${document.getElementById("total").textContent}`;
  document.getElementById("orderSuccess").textContent = "";
  checkoutModal.classList.add("show");
});

document.getElementById("closeCheckout").addEventListener("click", () => {
  checkoutModal.classList.remove("show");
});

checkoutModal.addEventListener("click", event => {
  if (event.target === checkoutModal) checkoutModal.classList.remove("show");
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length) return;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal >= 3000 ? 0 : 150;
  const discount = subtotal >= 5000 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + delivery - discount;

  const pointsEarned = Math.floor(total / 100) * 10;
  rewardPoints += pointsEarned;
  localStorage.setItem("flamebitePoints", rewardPoints);
  document.getElementById("rewardPoints").textContent = rewardPoints;

  const orderNumber = "FB" + (1001 + Math.floor(Math.random() * 8999));

  lastOrder = {
    number: orderNumber,
    name: document.getElementById("customerName").value,
    phone: document.getElementById("customerPhone").value,
    address: document.getElementById("customerAddress").value,
    payment: document.getElementById("paymentMethod").value,
    total
  };

  document.getElementById("orderSuccess").innerHTML =
    `<strong>Demo order placed successfully!</strong><br>
     Your order number is <strong>${orderNumber}</strong>.<br>
     Order total: ${money(total)}<br>
     Points earned: ${pointsEarned}<br>
     Use this order number in the tracking section.`;

  cart = [];
  updateCart();
  document.getElementById("checkoutForm").reset();
});

document.getElementById("trackingForm").addEventListener("submit", event => {
  event.preventDefault();

  const entered = document.getElementById("trackingInput").value.trim().toUpperCase();
  const result = document.getElementById("trackingResult");

  if (lastOrder && entered === lastOrder.number.toUpperCase()) {
    result.textContent = `Order ${lastOrder.number}: Confirmed. This is a demo tracking status.`;
  } else {
    result.textContent = "Order not found in this browser session. Please check your demo order number.";
  }
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("contactMessage").textContent =
    "Thank you! This demo form does not send messages to an email server.";
  event.target.reset();
});

renderProducts();
updateCart();
