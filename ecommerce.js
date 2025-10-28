document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("grand-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function calculateTotals() {
    let subtotal = 0;
    cart.forEach(item => subtotal += item.price * item.quantity);
    const tax = subtotal * 0.075;
    const grandTotal = subtotal + tax;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${grandTotal.toFixed(2)}`;
  }

  function renderCart() {
    cartContainer.innerHTML = "";
    if (cart.length === 0) {
      cartContainer.innerHTML = `<p style="text-align:center; color:#777;">Your cart is empty.</p>`;
      calculateTotals();
      return;
    }

    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <div class="cart-details">
          <img src="https://via.placeholder.com/60" alt="${item.name}">
          <div class="item-info">
            <h4>${item.name}</h4>
            <p>$${item.price}</p>
          </div>
        </div>
        <div class="quantity">
          <button class="decrease">-</button>
          <span>${item.quantity}</span>
          <button class="increase">+</button>
        </div>
      `;

      div.querySelector(".increase").addEventListener("click", () => {
        item.quantity++;
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      div.querySelector(".decrease").addEventListener("click", () => {
        if (item.quantity > 1) {
          item.quantity--;
        } else {
          cart.splice(index, 1);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      cartContainer.appendChild(div);
    });

    calculateTotals();
  }

  renderCart();

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty. Add something first.");
      return;
    }
    alert("Order placed successfully! (Not really, but your math checks out.)");
    localStorage.removeItem("cart");
    location.reload();
  });
});
