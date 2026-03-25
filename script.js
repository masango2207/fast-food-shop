const menuItems = [
  {
    id: 1,
    name: "Taxi Rank Kota",
    category: "Kota",
    price: 55,
    description: "Russian, chips, atchar, egg, and cheese.",
    image: "images/South%20African%20cuisine%20Kota.jpeg",
    featured: true,
  },
  {
    id: 2,
    name: "Gqom Smash Burger",
    category: "Burgers",
    price: 68,
    description: "Double smash patty with chilli mayo.",
    image: "images/Gqom%20Smash%20Burger.jpeg",
    featured: true,
  },
  {
    id: 3,
    name: "Braai Fire Burger",
    category: "Burgers",
    price: 72,
    description: "Smoky beef, tomato relish, caramelised onion.",
    image: "images/Chesa%20Nyama%20Burger.jpeg",
    featured: false,
  },
  {
    id: 4,
    name: "Soviet Fries",
    category: "Sides",
    price: 32,
    description: "Loaded masala fries with cheese dust.",
    image: "images/Soviet%20Fries.jpeg",
    featured: true,
  },
  {
    id: 5,
    name: "Kasi Wings",
    category: "Sides",
    price: 45,
    description: "Six sticky wings with peri drizzle.",
    image: "images/wings.jpeg",
    featured: false,
  },
  {
    id: 6,
    name: "2L Jazz Cooler",
    category: "Drinks",
    price: 28,
    description: "Pick your favourite soft drink.",
    image: "images/2l%20Jazz%20Cooler.jpeg",
    featured: false,
  },
  {
    id: 7,
    name: "Kota Lite",
    category: "Kota",
    price: 40,
    description: "Vienna, chips, sliced gherkin.",
    image: "images/South%20African%20cuisine%20Kota.jpeg",
    featured: false,
  },
  {
    id: 8,
    name: "Chesa Nyama Burger",
    category: "Burgers",
    price: 75,
    description: "Beef patty, chilli cheese, tomato.",
    image: "images/Chesa%20Nyama%20Burger.jpeg",
    featured: true,
  },
  {
    id: 9,
    name: "Street Vibes Soda",
    category: "Drinks",
    price: 18,
    description: "330ml can, icy cold.",
    image: "images/Strawberry%20Soda.jpeg",
    featured: false,
  },
  {
    id: 10,
    name: "Ginger Beer Pop",
    category: "Drinks",
    price: 20,
    description: "330ml spicy ginger fizz.",
    image: "images/Ginger%20Beer%20Pop.jpeg",
    featured: false,
  },
  {
    id: 11,
    name: "Cream Soda Classic",
    category: "Drinks",
    price: 22,
    description: "500ml sweet vanilla sparkle.",
    image: "images/Cream%20Soda.jpeg",
    featured: false,
  },
  {
    id: 12,
    name: "Lemon Ice Shandy",
    category: "Drinks",
    price: 24,
    description: "500ml lemon-lime cooler.",
    image: "images/Lemon%20Ice%20Shandy.jpeg",
    featured: false,
  },
  {
    id: 13,
    name: "Still Water 500ml",
    category: "Drinks",
    price: 15,
    description: "Cold bottled water.",
    image: "images/Still%20Water.jpeg",
    featured: false,
  },
  {
    id: 14,
    name: "Pineapple Cooler",
    category: "Drinks",
    price: 26,
    description: "Tropical pineapple soda.",
    image: "images/Sparkling%20Pineapple%20Lemonade.jpeg",
    featured: false,
  },
  {
    id: 15,
    name: "Castle Lite",
    category: "Alcoholic",
    price: 30,
    description: "330ml bottle, ice cold.",
    image: "images/Castle%20Lite%20Draught.jpeg",
    featured: false,
  },
  {
    id: 16,
    name: "Savanna Dry",
    category: "Alcoholic",
    price: 35,
    description: "330ml cider, crisp and dry.",
    image: "images/Savanna%20Cider.jpeg",
    featured: false,
  },
  {
    id: 17,
    name: "Hunters Gold",
    category: "Alcoholic",
    price: 35,
    description: "330ml cider, sweet finish.",
    image: "images/Hunters%20Gold.jpeg",
    featured: false,
  },
  {
    id: 18,
    name: "Windhoek Lager",
    category: "Alcoholic",
    price: 32,
    description: "330ml premium lager.",
    image: "images/Windhoek%20Beer.jpeg",
    featured: false,
  },
  {
    id: 19,
    name: "Mazets Big Boss",
    category: "Platters",
    price: 299,
    description: "Big boss meal with wings, fries, and drinks.",
    image: "images/mazets%20big%20boss%20meal_.jpeg",
    featured: false,
  },
  {
    id: 20,
    name: "Dagwood",
    category: "Platters",
    price: 199,
    description: "Stacked dagwood with chips and a cold drink.",
    image: "images/Dagwood%20%F0%9F%A5%AA%F0%9F%8D%9F.jpeg",
    featured: false,
  },
  {
    id: 21,
    name: "Kasi Feast Platter",
    category: "Platters",
    price: 199,
    description: "Family feast with burgers, wings, fries, and drinks.",
    image: "images/Kasi%20Feast%20Platter.jpeg",
    featured: false,
  },
];

const cart = {};
const orders = [];
const reviews = [
  {
    id: 1,
    name: "Zanele M.",
    rating: 5,
    comment: "That kota hits every time. Fresh, hot, and packed!",
  },
  {
    id: 2,
    name: "Sbu K.",
    rating: 4,
    comment: "Wings were fire. Love the vibe and fast service.",
  },
  {
    id: 3,
    name: "Lebo D.",
    rating: 5,
    comment: "Best burger in the hood. The chilli mayo is the one.",
  },
];

const menuGrid = document.getElementById("menuGrid");
const featuredGrid = document.getElementById("featuredGrid");
const categoryTabs = document.getElementById("categoryTabs");
const cartBox = document.getElementById("cart");
const menuSearch = document.getElementById("menuSearch");
const orderSummary = document.getElementById("orderSummary");
const ordersList = document.getElementById("ordersList");
const reviewList = document.getElementById("reviewList");
const alcoholGrid = document.getElementById("alcoholGrid");
const beveragesGrid = document.getElementById("beveragesGrid");
const platterGrid = document.getElementById("platterGrid");

const formatZar = (value) => `R${value.toFixed(0)}`;

const excludedCategories = new Set(["Alcoholic", "Platters", "Drinks"]);
const categories = [
  "All",
  ...new Set(
    menuItems
      .map((item) => item.category)
      .filter((category) => !excludedCategories.has(category))
  ),
];
let activeCategory = "All";

const renderTabs = () => {
  categoryTabs.innerHTML = categories
    .map(
      (category) =>
        `<button class="tab ${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
    )
    .join("");
};

const renderFeatured = () => {
  const featured = menuItems.filter((item) => item.featured);
  featuredGrid.innerHTML = featured
    .map(
      (item, index) => `
      <article class="card" style="animation-delay: ${index * 0.1}s">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <div class="price-row">
          <span>${formatZar(item.price)}</span>
          <button class="cta small" data-add="${item.id}">Add</button>
        </div>
      </article>
    `
    )
    .join("");
};

const renderMenu = () => {
  const searchTerm = menuSearch.value.toLowerCase();
  const filtered = menuItems.filter((item) => {
    if (excludedCategories.has(item.category)) return false;
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = filtered
    .map(
      (item, index) => `
      <article class="card" style="animation-delay: ${index * 0.05}s">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <p class="label">${item.category}</p>
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <div class="price-row">
          <span>${formatZar(item.price)}</span>
          <button class="cta small" data-add="${item.id}">Add to cart</button>
        </div>
      </article>
    `
    )
    .join("");
};

const renderAlcohol = () => {
  if (!alcoholGrid) return;
  const alcoholic = menuItems.filter((item) => item.category === "Alcoholic");
  alcoholGrid.innerHTML = alcoholic
    .map(
      (item, index) => `
      <article class="card" style="animation-delay: ${index * 0.05}s">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <p class="label">${item.category}</p>
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <div class="price-row">
          <span>${formatZar(item.price)}</span>
          <button class="cta small" data-add="${item.id}">Add to cart</button>
        </div>
      </article>
    `
    )
    .join("");
};

const renderBeverages = () => {
  if (!beveragesGrid) return;
  const beverages = menuItems.filter((item) => item.category === "Drinks");
  beveragesGrid.innerHTML = beverages
    .map(
      (item, index) => `
      <article class="card" style="animation-delay: ${index * 0.05}s">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <p class="label">Beverages</p>
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <div class="price-row">
          <span>${formatZar(item.price)}</span>
          <button class="cta small" data-add="${item.id}">Add to cart</button>
        </div>
      </article>
    `
    )
    .join("");
};

const renderPlatters = () => {
  if (!platterGrid) return;
  const platters = menuItems.filter((item) => item.category === "Platters");
  platterGrid.innerHTML = platters
    .map(
      (item, index) => `
      <article class="card platter-card" style="animation-delay: ${index * 0.05}s">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <p class="label">Platters</p>
        <h4>${item.name}</h4>
        <p>${item.description}</p>
        <div class="price-row">
          <span>${formatZar(item.price)}</span>
          <button class="cta small" data-add="${item.id}">Add</button>
        </div>
      </article>
    `
    )
    .join("");
};
const renderCart = () => {
  const items = Object.values(cart);
  if (items.length === 0) {
    cartBox.innerHTML = `
      <h3>Cart is empty</h3>
      <p class="mini">Add some township classics to get started.</p>
    `;
    return;
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const eligibleSubtotal = items.reduce((sum, item) => {
    if (isSpecialEligible(item)) {
      return sum + item.price * item.qty;
    }
    return sum;
  }, 0);
  const discountRate = 0.1;
  const discount = eligibleSubtotal > 0 ? eligibleSubtotal * discountRate : 0;
  const total = Math.max(0, subtotal - discount);

  cartBox.innerHTML = `
    <h3>Cart</h3>
    ${items
      .map(
        (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <p class="mini">${formatZar(item.price)} each</p>
          </div>
          <div class="quantity">
            <button data-qty="dec" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button data-qty="inc" data-id="${item.id}">+</button>
          </div>
        </div>
      `
      )
      .join("")}
    ${discount > 0 ? `<div class="price-row"><span>Special discount (10%)</span><span>-${formatZar(discount)}</span></div>` : ""}
    <div class="price-row">
      <span>Total</span>
      <span>${formatZar(total)}</span>
    </div>
  `;
};

const isSpecialEligible = (item) => {
  const name = item.name.toLowerCase();
  return item.category === "Kota" || name.includes("dagwood");
};

const showToast = (message) => {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerHTML = `<span class="toast-icon">🛒</span>${message}`;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
};

const addToCart = (id) => {
  const item = menuItems.find((menuItem) => menuItem.id === Number(id));
  if (!item) return;
  if (cart[id]) {
    cart[id].qty += 1;
  } else {
    cart[id] = { ...item, qty: 1 };
  }
  renderCart();
  showToast(`${item.name} added to cart`);
};

const updateQty = (id, delta) => {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) {
    delete cart[id];
  }
  renderCart();
};

const handleOrderSubmit = (event) => {
  event.preventDefault();
  const form = event.target;
  const items = Object.values(cart);
  if (items.length === 0) {
    orderSummary.textContent = "Add items before placing an order.";
    return;
  }

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryType = document.querySelector(".toggle.active")?.dataset.delivery;
  const order = {
    id: `MC-${Math.floor(Math.random() * 9000) + 1000}`,
    name: form.name.value,
    phone: form.phone.value,
    type: deliveryType,
    address: form.address.value,
    hub: form.hub.value,
    notes: form.notes.value,
    items,
    total,
    status: "New",
    time: new Date().toLocaleTimeString("en-ZA", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  orders.unshift(order);
  Object.keys(cart).forEach((key) => delete cart[key]);
  renderCart();
  renderOrders();
  form.reset();
  orderSummary.textContent = `Thanks ${order.name}! Your order ${order.id} is confirmed.`;
};

const renderOrders = () => {
  if (orders.length === 0) {
    ordersList.innerHTML = '<p class="mini">No orders yet.</p>';
    return;
  }

  ordersList.innerHTML = orders
    .map(
      (order) => `
      <div class="order-entry">
        <strong>${order.id}</strong>
        <span class="mini">${order.time} • ${order.type}</span>
        <span class="mini">${order.items.length} item(s) • ${formatZar(order.total)}</span>
        <span class="status">Status: ${order.status}</span>
        <select data-status="${order.id}">
          ${["New", "Cooking", "Ready", "Delivered"]
            .map(
              (status) =>
                `<option value="${status}" ${status === order.status ? "selected" : ""}>${status}</option>`
            )
            .join("")}
        </select>
      </div>
    `
    )
    .join("");
};

const renderReviews = () => {
  if (!reviewList) return;
  reviewList.innerHTML = reviews
    .map(
      (review) => `
      <div class="review-card">
        <div class="stars">${"★".repeat(review.rating)}${"☆".repeat(
        5 - review.rating
      )}</div>
        <h4>${review.name}</h4>
        <p>${review.comment}</p>
      </div>
    `
    )
    .join("");
};

const handleReviewSubmit = (event) => {
  event.preventDefault();
  const form = event.target;
  const newReview = {
    id: reviews.length + 1,
    name: form.reviewer.value,
    rating: Number(form.rating.value),
    comment: form.comment.value,
  };
  reviews.unshift(newReview);
  renderReviews();
  form.reset();
};

const handleAdminSubmit = (event) => {
  event.preventDefault();
  const form = event.target;
  const newItem = {
    id: menuItems.length + 1,
    name: form.name.value,
    category: form.category.value,
    price: Number(form.price.value),
    description: form.description.value || "Township favourite.",
    featured: false,
  };
  menuItems.push(newItem);
  if (!categories.includes(newItem.category)) {
    categories.push(newItem.category);
  }
  renderTabs();
  renderMenu();
  form.reset();
};

const toggleDelivery = (type) => {
  const addressField = document.getElementById("addressField");
  const pickupField = document.getElementById("pickupField");
  if (type === "delivery") {
    addressField.style.display = "grid";
    pickupField.style.display = "none";
  } else {
    addressField.style.display = "none";
    pickupField.style.display = "grid";
  }
};

const detectLocation = () => {
  const status = document.getElementById("locationStatus");
  if (!navigator.geolocation) {
    status.textContent = "Location not supported on this device.";
    return;
  }

  status.textContent = "Detecting location...";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      status.textContent = `Location detected (${latitude.toFixed(2)}, ${longitude.toFixed(2)}). Nearest hub selected.`;
      document.querySelector("select[name='hub']").selectedIndex = 0;
    },
    () => {
      status.textContent = "We could not detect your location. Please select a hub.";
    }
  );
};

const bindEvents = () => {
  document.body.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      addToCart(addButton.dataset.add);
    }

    const qtyButton = event.target.closest("[data-qty]");
    if (qtyButton) {
      const delta = qtyButton.dataset.qty === "inc" ? 1 : -1;
      updateQty(qtyButton.dataset.id, delta);
    }

    const tabButton = event.target.closest(".tab");
    if (tabButton) {
      activeCategory = tabButton.dataset.category;
      renderTabs();
      renderMenu();
    }

    const toggleButton = event.target.closest(".toggle");
    if (toggleButton) {
      document.querySelectorAll(".toggle").forEach((btn) => btn.classList.remove("active"));
      toggleButton.classList.add("active");
      toggleDelivery(toggleButton.dataset.delivery);
    }

    const scrollButton = event.target.closest("[data-scroll]");
    if (scrollButton) {
      const target = document.getElementById(scrollButton.dataset.scroll);
      target?.scrollIntoView({ behavior: "smooth" });
    }
  });

  menuSearch.addEventListener("input", renderMenu);
  document.getElementById("checkoutForm").addEventListener("submit", handleOrderSubmit);
  document.getElementById("adminForm").addEventListener("submit", handleAdminSubmit);
  const reviewForm = document.getElementById("reviewForm");
  if (reviewForm) {
    reviewForm.addEventListener("submit", handleReviewSubmit);
  }
  document.getElementById("ordersList").addEventListener("change", (event) => {
    const select = event.target.closest("[data-status]");
    if (!select) return;
    const order = orders.find((item) => item.id === select.dataset.status);
    if (order) {
      order.status = select.value;
      renderOrders();
      showToast(`Order ${order.id} is now ${order.status}`);
    }
  });
  document.getElementById("detectLocation").addEventListener("click", detectLocation);

  const promoModal = document.getElementById("promoModal");
  const closePromo = document.getElementById("closePromo");
  if (promoModal && closePromo) {
    closePromo.addEventListener("click", () => {
      promoModal.classList.remove("show");
      promoModal.setAttribute("aria-hidden", "true");
    });
    promoModal.addEventListener("click", (event) => {
      if (event.target === promoModal) {
        promoModal.classList.remove("show");
        promoModal.setAttribute("aria-hidden", "true");
      }
    });
  }
};

const init = () => {
  renderTabs();
  renderFeatured();
  renderMenu();
  renderBeverages();
  renderAlcohol();
  renderPlatters();
  renderCart();
  renderOrders();
  renderReviews();
  toggleDelivery("delivery");
  bindEvents();

  const promoModal = document.getElementById("promoModal");
  if (promoModal) {
    setTimeout(() => {
      promoModal.classList.add("show");
      promoModal.setAttribute("aria-hidden", "false");
    }, 400);
  }
};

init();
