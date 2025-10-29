
//  SHOPPING CART FUNCTIONALITY


// Select all cart items
const cartItems = document.querySelectorAll(".cart-item");

// Function to update the total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent.replace("$", ""));
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  document.querySelector(".total-price").textContent = "$" + total.toFixed(2);
}

// Loop through each cart item
cartItems.forEach(item => {
  const plusBtn = item.querySelector(".plus-btn");
  const minusBtn = item.querySelector(".minus-btn");
  const quantityElem = item.querySelector(".quantity");
  const deleteBtn = item.querySelector(".delete-btn");
  const heartBtn = item.querySelector(".like-btn");

  // ✅ Increase quantity
  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElem.textContent);
    quantityElem.textContent = quantity + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElem.textContent);
    if (quantity > 1) {
      quantityElem.textContent = quantity - 1;
      updateTotal();
    }
  });

  //  Delete item
  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  //  Like button toggle
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("liked");
  });
});

//  Initial total update
updateTotal();
