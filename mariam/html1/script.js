// EMAIL
function subscribe() {
  let email = document.getElementById("email").value;

  if (email === "") {
    alert("Enter your email");
  } else {
    alert("Subscribed 🎉");
  }
}
//CART
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("vortex_cart")) || [];

  cart.push({ name, price });

  localStorage.setItem("vortex_cart", JSON.stringify(cart));

  updateCartCount();

  alert(name + " added to cart 🛒");
}
//ICON
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").innerText = cart.length;
}

updateCartCount();
