// ==========================
// PRODUCT DATA
// ==========================
const products = [
  { id:1, name:"Laptop", price:50000, images:["images/laptop1.jpg","images/laptop2.jpg"] },
  { id:2, name:"Phone", price:30000, images:["images/phone1.jpg","images/phone2.jpg"] },
  { id:3, name:"Headphones", price:2000, images:["images/headphones1.jpg","images/headphones2.jpg"] },
  { id:4, name:"Watch", price:4000, images:["images/watch1.jpg","images/watch2.jpg"] },
  { id:5, name:"Speaker", price:1500, images:["images/speaker1.jpg","images/speaker2.jpg"] },
  { id:6, name:"T-Shirt", price:500, images:["images/tshirt1.jpg","images/tshirt2.jpg"] },
  { id:7, name:"Jeans", price:1200, images:["images/jeans1.jpg","images/jeans2.jpg"] },
  { id:8, name:"Shoes", price:2500, images:["images/shoes1.jpg","images/shoes2.jpg"] },
  { id:9, name:"Jacket", price:3000, images:["images/jacket1.jpg","images/jacket2.jpg"] },
  { id:10, name:"Backpack", price:1800, images:["images/bag1.jpg","images/bag2.jpg"] }
];

// Save globally
localStorage.setItem("allProducts", JSON.stringify(products));


// ==========================
// PAGE DETECTION
// ==========================
const isHome = document.getElementById("productList");
const isProductPage = document.getElementById("mainImg");


// ==========================
// HOME PAGE LOGIC
// ==========================
if (isHome) {

  const productList = document.getElementById("productList");

  function displayProducts(list) {
    productList.innerHTML = "";

    list.forEach(p => {
      const div = document.createElement("div");
      div.className = "product";

      div.innerHTML = `
        <img src="${p.images[0]}" style="width:100%; height:150px; object-fit:cover;">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="viewProduct(${p.id})">View</button>
      `;

      productList.appendChild(div);
    });
  }

  window.viewProduct = function(id) {
    localStorage.setItem("selectedProduct", id);
    window.location.href = "product.html";
  };

  displayProducts(products);


  // 🔍 SEARCH + AUTOCOMPLETE
  const search = document.getElementById("search");
  const suggestions = document.getElementById("suggestions");

  search.addEventListener("input", e => {
    const value = e.target.value.toLowerCase();

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
    suggestions.innerHTML = "";

    filtered.forEach(p => {
      const div = document.createElement("div");
      div.textContent = p.name;

      div.onclick = () => {
        search.value = p.name;
        displayProducts([p]);
        suggestions.innerHTML = "";
      };

      suggestions.appendChild(div);
    });
  });
}


// ==========================
// PRODUCT PAGE LOGIC
// ==========================
if (isProductPage) {

  const products = JSON.parse(localStorage.getItem("allProducts"));
  const id = localStorage.getItem("selectedProduct");
  const product = products.find(p => p.id == id);

  document.getElementById("name").textContent = product.name;
  document.getElementById("price").textContent = "₹" + product.price;

  const mainImg = document.getElementById("mainImg");
  mainImg.src = product.images[0];

  // Gallery
  const thumbs = document.getElementById("thumbs");
  product.images.forEach(img => {
    const el = document.createElement("img");
    el.src = img;
    el.width = 60;
    el.style.cursor = "pointer";

    el.onclick = () => mainImg.src = img;

    thumbs.appendChild(el);
  });

  // Reviews
  function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem("reviews")) || {};
    const list = document.getElementById("reviewsList");
    list.innerHTML = "";

    (reviews[id] || []).forEach(r => {
      list.innerHTML += `⭐${r.rating} - ${r.text}<br>`;
    });
  }

  window.addReview = function() {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || {};
    if (!reviews[id]) reviews[id] = [];

    reviews[id].push({
      rating: document.getElementById("rating").value,
      text: document.getElementById("review").value
    });

    localStorage.setItem("reviews", JSON.stringify(reviews));
    loadReviews();
  };

  loadReviews();

  // Buy Now
  window.buyNow = function() {
    localStorage.setItem("buyNowProduct", JSON.stringify(product));
    window.location.href = "checkout.html";
  };
}


// ==========================
// CHECKOUT PAGE LOGIC
// ==========================
if (window.location.pathname.includes("checkout.html")) {

  window.placeOrder = async function() {
    const product = JSON.parse(localStorage.getItem("buyNowProduct"));

    if (!product) {
      alert("No product selected");
      return;
    }

    alert("Proceeding to payment for ₹" + product.price);

    // (Your Razorpay code goes here)
  };
}


// ==========================
// AUTH LOGOUT
// ==========================
window.logout = function() {
  if (typeof firebase !== "undefined") {
    firebase.auth().signOut();
  }
};