const dishes = [
  { name: "Appam & Vegetable Stew", state: "Kerala", region: "kerala", type: "veg", price: 240, description: "Soft, lacy appams with a gentle coconut-milk vegetable stew.", image: "photo-1601050690597-df0568f70950" },
  { name: "Malabar Chicken Curry", state: "Kerala", region: "kerala", type: "non-veg", price: 320, description: "Slow-cooked chicken in a fragrant, coconut-rich Malabar masala.", image: "photo-1603894584373-5ac82b2ae398" },
  { name: "Puttu & Kadala Curry", state: "Kerala", region: "kerala", type: "veg", price: 210, description: "Steamed rice puttu with Kerala-style black chickpea curry.", image: "photo-1585937421612-70a008356fbe" },
  { name: "Kerala Fish Curry & Rice", state: "Kerala", region: "kerala", type: "non-veg", price: 350, description: "Tangy, coconut-laced fish curry with steamed Kerala rice.", image: "photo-1565557623262-b51c2513a641" },
  { name: "Palada Payasam", state: "Kerala", region: "kerala", type: "dessert", price: 160, description: "A festive Kerala pudding of rice ada, milk, and gentle sweetness.", image: "photo-1604329760661-e71dc83f8f26" },
  { name: "Pesarattu & Ginger Chutney", state: "Andhra Pradesh", region: "andhra", type: "veg", price: 190, description: "Crisp green-gram dosa served with a bright, punchy ginger chutney.", image: "photo-1630383249896-424e482df921" },
  { name: "Andhra Chicken Fry", state: "Andhra Pradesh", region: "andhra", type: "non-veg", price: 310, description: "Peppery, chilli-rich chicken tossed with curry leaves and spices.", image: "photo-1586511925558-a4c6376fe65f" },
  { name: "Gutti Vankaya & Rice", state: "Andhra Pradesh", region: "andhra", type: "veg", price: 240, description: "Tender baby eggplants in a rich, nutty Andhra curry with rice.", image: "photo-1631452180519-c014fe946bc7" },
  { name: "Gongura Mutton", state: "Andhra Pradesh", region: "andhra", type: "non-veg", price: 390, description: "Slow-braised mutton with Andhra's signature tangy sorrel leaves.", image: "photo-1631515243349-e0cb75fb8d3a" },
  { name: "Pootharekulu", state: "Andhra Pradesh", region: "andhra", type: "dessert", price: 140, description: "Delicate paper-thin rice sweet with a lovely jaggery filling.", image: "photo-1626777552726-4a6b54c97e46" },
  { name: "Idli, Sambar & Chutney", state: "Tamil Nadu", region: "tamil-nadu", type: "veg", price: 170, description: "Fluffy steamed idlis, warming sambar, and freshly ground chutney.", image: "photo-1601050690117-94f5f6fa8bd7" },
  { name: "Chettinad Chicken", state: "Tamil Nadu", region: "tamil-nadu", type: "non-veg", price: 340, description: "Fiery, aromatic chicken with freshly roasted Chettinad spices.", image: "photo-1574484284002-952d92456975" },
  { name: "Ven Pongal & Coconut Chutney", state: "Tamil Nadu", region: "tamil-nadu", type: "veg", price: 180, description: "Comforting rice and lentils tempered with pepper, cumin, and ghee.", image: "photo-1626082927389-6cd097cdc6ec" },
  { name: "Kothu Parotta", state: "Tamil Nadu", region: "tamil-nadu", type: "non-veg", price: 290, description: "Chopped flaky parotta wok-tossed with egg, chicken, and masala.", image: "photo-1600891964599-f61ba0e24092" },
  { name: "Madurai Jigarthanda", state: "Tamil Nadu", region: "tamil-nadu", type: "dessert", price: 150, description: "A cool Madurai classic with milk, almond gum, and nannari syrup.", image: "photo-1563245372-f21724e3856d" },
  { name: "Bisi Bele Bath", state: "Karnataka", region: "karnataka", type: "veg", price: 220, description: "A comforting rice, lentil, and vegetable one-pot classic.", image: "photo-1511690743698-d9d85f2fbf38" },
  { name: "Coorg Pandi Curry", state: "Karnataka", region: "karnataka", type: "non-veg", price: 380, description: "Coorg-style pork simmered with distinctive kachampuli flavours.", image: "photo-1576402187878-974f70c890a5" },
  { name: "Mysore Masala Dosa", state: "Karnataka", region: "karnataka", type: "veg", price: 200, description: "A crisp dosa with spicy Mysore chutney, potato palya, and sambar.", image: "photo-1596797038530-2c107229654b" },
  { name: "Mangalorean Fish Curry", state: "Karnataka", region: "karnataka", type: "non-veg", price: 360, description: "Coastal fish curry with coconut, red chilli, and steamed rice.", image: "photo-1504674900247-0877df9cc836" },
  { name: "Mysore Pak", state: "Karnataka", region: "karnataka", type: "dessert", price: 130, description: "A melt-in-your-mouth Mysore sweet made with ghee and gram flour.", image: "photo-1540189549336-e6e99c3679fe" }
];

const menuGrid = document.querySelector("#menu-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const floatingCart = document.querySelector("#floating-cart");
const floatingCartCount = document.querySelector(".floating-cart-count");
const cartMessage = document.querySelector(".cart-message");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector(".form-message");
const cartDialog = document.querySelector("#cart-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const cartSummary = document.querySelector("#cart-summary");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartTotal = document.querySelector("#cart-total");
const checkoutTotal = document.querySelector("#checkout-total");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutMessage = document.querySelector(".checkout-message");
const toastMessage = document.querySelector("#toast-message");
const chatPanel = document.querySelector("#chat-panel");
const chatLauncher = document.querySelector("#chat-launcher");
const chatMessages = document.querySelector("#chat-messages");
const chatForm = document.querySelector("#chat-form");

const cart = new Map();
const formatRupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;
let toastTimer;

function showToast(message) {
  toastMessage.textContent = message;
  toastMessage.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastMessage.classList.remove("visible"), 2800);
}

function renderMenu() {
  menuGrid.innerHTML = dishes.map((dish, index) => `
    <article class="menu-card" data-category="${dish.type}" data-region="${dish.region}">
      <div class="card-image">
        <img src="https://images.unsplash.com/${dish.image}?auto=format&amp;fit=crop&amp;w=700&amp;q=80"
          alt="${dish.name}, ${dish.state === "Andhra Pradesh" ? "an" : "a"} ${dish.state} ${dish.type === "dessert" ? "sweet dish" : "dish"}" loading="${index < 6 ? "eager" : "lazy"}">
        <span class="category-tag">${dish.type === "veg" ? "🌱 VEG" : dish.type === "non-veg" ? "🍗 NON-VEG" : "🍮 DESSERT"} · ${dish.state.toUpperCase()}</span>
      </div>
      <div class="card-content">
        <div class="card-title-row"><h3>${dish.name}</h3><span class="price">${formatRupees(dish.price)}</span></div>
        <p>${dish.description}</p>
        <button class="add-button" type="button" data-name="${dish.name}">Add to cart <span aria-hidden="true">+</span></button>
      </div>
    </article>
  `).join("");
}

function applyFilter(filter) {
  menuGrid.querySelectorAll(".menu-card").forEach((card) => {
    const matches = filter === "all" || card.dataset.category === filter || card.dataset.region === filter;
    card.hidden = !matches;
  });
}

function updateCart() {
  const entries = Array.from(cart.entries());
  const totalItems = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const totalPrice = entries.reduce((sum, [name, quantity]) => {
    const dish = dishes.find((item) => item.name === name);
    return sum + dish.price * quantity;
  }, 0);

  cartCount.textContent = totalItems;
  floatingCartCount.textContent = totalItems;
  cartButton.setAttribute("aria-label", `Open cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`);
  floatingCart.setAttribute("aria-label", `Open cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`);
  emptyCart.hidden = totalItems > 0;
  cartSummary.hidden = totalItems === 0;
  cartSubtotal.textContent = formatRupees(totalPrice);
  cartTotal.textContent = formatRupees(totalPrice);
  checkoutTotal.textContent = formatRupees(totalPrice);
  cartItems.innerHTML = entries.map(([name, quantity]) => {
    const dish = dishes.find((item) => item.name === name);
    return `
      <article class="cart-item">
        <img src="https://images.unsplash.com/${dish.image}?auto=format&amp;fit=crop&amp;w=180&amp;q=75" alt="" loading="lazy">
        <div class="cart-item-info">
          <strong>${dish.name}</strong><span>${formatRupees(dish.price)} each</span>
          <div class="quantity-control">
            <button type="button" data-cart-action="decrease" data-name="${dish.name}" aria-label="Remove one ${dish.name}">−</button>
            <span>${quantity}</span>
            <button type="button" data-cart-action="increase" data-name="${dish.name}" aria-label="Add one ${dish.name}">+</button>
          </div>
        </div>
        <strong class="cart-item-total">${formatRupees(dish.price * quantity)}</strong>
      </article>
    `;
  }).join("");
}

function addChatMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `chat-bubble ${sender === "guest" ? "guest-bubble" : "agent-bubble"}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

renderMenu();
updateCart();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    applyFilter(button.dataset.filter);
  });
});

menuGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-button");
  if (!addButton) return;

  const dishName = addButton.dataset.name;
  cart.set(dishName, (cart.get(dishName) || 0) + 1);
  updateCart();
  cartMessage.textContent = `${dishName} added to your cart.`;
  showToast(`${dishName} added to your cart`);
});

cartButton.addEventListener("click", () => cartDialog.showModal());
floatingCart.addEventListener("click", () => cartDialog.showModal());

cartItems.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-cart-action]");
  if (!actionButton) return;

  const { name, cartAction } = actionButton.dataset;
  const quantity = cart.get(name) || 0;
  if (cartAction === "increase") cart.set(name, quantity + 1);
  if (cartAction === "decrease" && quantity <= 1) cart.delete(name);
  else if (cartAction === "decrease") cart.set(name, quantity - 1);
  updateCart();
});

document.querySelectorAll(".close-dialog").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  if (cart.size === 0) return;
  cartDialog.close();
  checkoutMessage.textContent = "";
  checkoutDialog.showModal();
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!checkoutForm.reportValidity()) return;

  const customerName = new FormData(checkoutForm).get("customerName").trim();
  cart.clear();
  updateCart();
  checkoutForm.reset();
  checkoutDialog.close();
  showToast(`Thank you, ${customerName}! Your demo order is placed.`);
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const name = new FormData(contactForm).get("name").trim();
  formMessage.textContent = `Thanks, ${name}! Your note is ready. We'll be in touch soon.`;
  contactForm.reset();
});

function setChatOpen(isOpen) {
  chatPanel.classList.toggle("open", isOpen);
  chatPanel.setAttribute("aria-hidden", String(!isOpen));
  chatLauncher.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) document.querySelector("#chat-input").focus();
}

chatLauncher.addEventListener("click", () => setChatOpen(!chatPanel.classList.contains("open")));
document.querySelector(".chat-close").addEventListener("click", () => setChatOpen(false));

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!chatForm.reportValidity()) return;

  const input = chatForm.elements.chatMessage;
  const message = input.value.trim();
  if (!message) return;

  addChatMessage(message, "guest");
  input.value = "";
  window.setTimeout(() => {
    addChatMessage("Thanks for reaching out! This is a chat demo. Please use the contact form to send a real message.", "agent");
  }, 650);
});
