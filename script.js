let cart = [];
const cartCount = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-to-cart");
const cartModal = document.getElementById("cart-modal");
const cartBtn = document.getElementById("cart-btn");
const closeBtn = document.querySelector(".close-btn");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Add to cart
addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    const item = cart.find((p) => p.name === name);

    if (item) {
      item.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCart();
    alert(`${name} added to your cart 🛒`);
  });
});

// Update cart display
function updateCart() {
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  cartCount.textContent = totalItems;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} x ${item.quantity} - $${item.price * item.quantity}
      <div>
        <button onclick="increaseItem(${index})">+</button>
        <button onclick="decreaseItem(${index})">-</button>
        <button onclick="removeItem(${index})">🗑</button>
      </div>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = `Total: $${total}`;
}

// Show/Hide Cart
cartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  cartModal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  cartModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === cartModal) cartModal.style.display = "none";
});

// Item Quantity Controls
function increaseItem(index) {
  cart[index].quantity += 1;
  updateCart();
}

function decreaseItem(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// Contact Form
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for your message 💖 We'll respond soon!");
  e.target.reset();
});
