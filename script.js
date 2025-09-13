function addToCart(productName) {
    const cart = document.getElementById("cartItems");
  
    const li = document.createElement("li");
    li.textContent = `${productName} added to cart`;
  
    cart.appendChild(li);
  }
  
  function filterProducts() {
    const query = document.getElementById("searchBar").value.toLowerCase();
    const products = document.querySelectorAll(".product-card");
  
    products.forEach(product => {
      const name = product.querySelector("h3").textContent.toLowerCase();
      if (name.includes(query)) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  }
  