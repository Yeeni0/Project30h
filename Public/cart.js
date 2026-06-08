
let cart = JSON.parse(localStorage.getItem("cart")) || [];


function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


function addToCart(product) {
  const existing = cart.find(p => p.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  alert("Produit ajouté au panier !");
}


function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
  displayCart();
  updateTotal();
}


function displayCart() {
  const container = document.getElementById("cart-container");
  if (!container) return; 

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Votre panier est vide.</p>";
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.style.marginBottom = "20px";

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Prix : ${item.price} €</p>
      <p>Quantité : ${item.quantity}</p>
      <button onclick="removeFromCart(${item.id})">Retirer</button>
    `;

    container.appendChild(div);
  });
}


function updateTotal() {
  const totalElement = document.getElementById("cart-total");
  if (!totalElement) return;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalElement.textContent = "Total : " + total.toFixed(2) + " €";
}
