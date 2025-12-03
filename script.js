// ------------- LOGIN ----------------
const correctEmail = "myfoodadmin@gmail.com";
const correctPassword = "food1234";

document.getElementById("loginBtn").addEventListener("click", function() {
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if(email === correctEmail && pass === correctPassword) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("platform").style.display = "block";
        error.textContent = "";
    } else {
        error.textContent = "❌ Wrong email or password!";
    }
});

// ------------- MENU + CART ---------------
const menu = [
  { name: "Cheese Pizza", price: 8, img: "images/pizza.jpg", category: "Pizza" },
  { name: "Pepperoni Pizza", price: 9, img: "images/pizza2.jpg", category: "Pizza" },
  { name: "Burger", price: 6, img: "images/burger.jpg", category: "Burger" },
  { name: "Cheeseburger", price: 7, img: "images/burger2.jpg", category: "Burger" },
  { name: "Fries", price: 3, img: "images/fries.jpg", category: "Drinks" },
  { name: "Soda", price: 2, img: "images/soda.jpg", category: "Drinks" }
];

const menuDiv = document.querySelector(".menu");
const cartItems = document.getElementById("cartItems");
const totalSpan = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartPopup = document.querySelector(".cart-popup");
const cartToggle = document.querySelector(".cart-toggle");
const categoryBtns = document.querySelectorAll(".category-btn");
const orderBtn = document.getElementById("orderBtn");
const curtain = document.getElementById("curtain");

let cart = [];

function displayMenu(category="All") {
  menuDiv.innerHTML = "";
  menu.filter(item => category==="All" || item.category===category)
      .forEach(item => {
        const div = document.createElement("div");
        div.classList.add("food-item");
        div.innerHTML = `
          <img src="${item.img}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p>$${item.price}</p>
          <input type="number" min="1" value="1">
          <button>Add to Cart</button>
        `;
        menuDiv.appendChild(div);

        const btn = div.querySelector("button");
        const qtyInput = div.querySelector("input");
        btn.addEventListener("click", () => addToCart(item, parseInt(qtyInput.value)));
      });
}

function addToCart(item, quantity) {
  const existing = cart.find(i => i.name===item.name);
  if(existing) existing.quantity += quantity;
  else cart.push({...item, quantity});
  updateCart();
  cartPopup.classList.add("show");
  setTimeout(()=>cartPopup.classList.remove("show"), 2000);
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.quantity} - $${item.price*item.quantity}`;
    cartItems.appendChild(li);
  });
  totalSpan.textContent = total;
}

checkoutBtn.addEventListener("click", ()=>{
  if(cart.length===0) alert("Cart is empty!");
  else {
    alert(`Thank you! Total: $${totalSpan.textContent}`);
    cart = [];
    updateCart();
  }
});

cartToggle.addEventListener("click", ()=>{ cartPopup.classList.toggle("show"); });

categoryBtns.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    categoryBtns.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    displayMenu(btn.dataset.category);
  });
});

// CURTAIN BUTTON
orderBtn.addEventListener("click", ()=>{
  curtain.style.display = "none"; // Hide curtain
  displayMenu(); // Ensure menu is visible
  document.querySelector(".menu").scrollIntoView({behavior:"smooth"});
});
