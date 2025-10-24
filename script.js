document.addEventListener("DOMContentLoaded", () => {
  const addToCartButtons = document.querySelectorAll(".product1 button, .product2 button, .product3 button, .product4 button, .product5 button, .product6 button, .product7 button, .product8 button, .product9 button");
  const cartContainer = document.querySelector(".container > .cart");
  const cartTitle = cartContainer.querySelector("h1");
  const cartContent = cartContainer.querySelector("p");
  const cartImage = cartContainer.querySelector("img");
  const confirmButton = cartContainer.querySelector("button");

  let cart = [];

  // Add item to cart
  addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
      const product = button.closest("div[class^='product']");
      const name = product.querySelector("h2").innerText;
      const price = parseFloat(product.querySelector("p").innerText.replace("$", ""));

      // Check if item already in cart
      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ name, price, quantity: 1 });
      }

      updateCartDisplay();
    });
  });

  // Update cart display
  function updateCartDisplay() {
    if (cart.length === 0) {
      cartTitle.innerText = "Your Cart(0)";
      cartImage.style.display = "block";
      cartContent.innerText = "Your added items will appear here";
      confirmButton.style.display = "none";
      return;
    }

    cartTitle.innerText = `Your Cart(${cart.length})`;
    cartImage.style.display = "none";
    confirmButton.style.display = "inline-block";

    let cartHTML = "";
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.quantity;
      cartHTML += `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });

    cartContent.innerText = `${cartHTML}\nTotal: $${total.toFixed(2)}`;
  }

  // Confirm order
  confirmButton.addEventListener("click", () => {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const confirmation = confirm(`Confirm your order?\n\n${cart.map(i => `${i.name} x${i.quantity} - $${(i.price * i.quantity).toFixed(2)}`).join("\n")}\n\nTotal: $${total.toFixed(2)}`);

    if (confirmation) {
      alert("✅ Order confirmed! Thank you for your purchase.");
      cart = [];
      updateCartDisplay();
    }
  });
});
