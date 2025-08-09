// Fix header on scroll
window.addEventListener('scroll', function () {
  var header = document.getElementById('header');
  if (window.scrollY > 0) {
    header.classList.add('header-fix');
  } else {
    header.classList.remove('header-fix');
  }
});

// === Cart Logic ===
let cart = [];

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const cartCount = document.querySelector('.nav-cart span');

  cartItems.innerHTML = '';
  let total = 0;
  let itemCount = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    itemCount += item.quantity;

    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong> - $${item.price} x ${item.quantity}
      </div>
      <div>
        <button onclick="increaseQty(${index})">+</button>
        <button onclick="decreaseQty(${index})">-</button>
        <button onclick="removeItem(${index})">Delete</button>
      </div>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.innerText = total.toFixed(2);
  cartCount.innerText = itemCount;
}

function increaseQty(index) {
  cart[index].quantity++;
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart.splice(index, 1); // remove item
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.new-product-cart-btn');
  buttons.forEach(button => {
    button.addEventListener('click', e => {
      e.preventDefault();
      const productBox = button.closest('.new-product-box');
      const title = productBox.querySelector('.new-product-title').innerText;
      const priceText = productBox.querySelector('.new-product-text span').innerText;
      const price = parseFloat(priceText.replace('$', ''));

      const existing = cart.find(item => item.name === title);
      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name: title, price: price, quantity: 1 });
      }

      updateCart();
    });
  });

  updateCart(); // ensure cart is rendered initially
});

// Toggle cart dropdown when clicking cart icon
document.getElementById('cart-toggle').addEventListener('click', () => {
  const cartDropdown = document.getElementById('cart-dropdown');
  cartDropdown.classList.toggle('visible');
});

// Toggle full-screen cart overlay
const cartToggle = document.getElementById('cart-toggle');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');

cartToggle.addEventListener('click', () => {
  cartOverlay.classList.add('visible');
});

closeCartBtn.addEventListener('click', () => {
  cartOverlay.classList.remove('visible');
});


