const container = document.getElementById("products");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const message = document.getElementById("message");
const cartCount = document.getElementById("cartCount");

let productsData = [];
let cart = 0;


fetch("https://fakestoreapi.com/products")
  .then(response => response.json()) 
  .then(data => {
    productsData = data;
    displayProducts(productsData);
    loadCategories(productsData);
  })
  .catch(error => {
    message.textContent = "Error loading products!";
  });


function displayProducts(products) {
  container.innerHTML = "";

  products.map(product => {

    const card = document.createElement("div");
    card.classList.add("card");

    
    const stars = "⭐".repeat(Math.round(product.rating.rate));

    card.innerHTML = `
      <img src="${product.image}">
      <h4>${product.title}</h4>
      <p>${product.description.substring(0, 80)}...</p>
      <p><strong>Price:</strong> $${product.price}</p>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Rating:</strong> ${stars} (${product.rating.rate})</p>
      <button>Add to Cart</button>
    `;

    
    card.querySelector("button").addEventListener("click", () => {
      cart++;
      cartCount.textContent = cart;
      alert("Product Added Successfully");
    });

    container.appendChild(card);
  });
}


function loadCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}


searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();
  const filtered = productsData.filter(product =>
    product.title.toLowerCase().includes(searchValue)
  );
  displayProducts(filtered);
});

categoryFilter.addEventListener("change", () => {
  const selected = categoryFilter.value;

  if (selected === "all") {
    displayProducts(productsData);
  } else {
    const filtered = productsData.filter(product =>
      product.category === selected
    );
    displayProducts(filtered);
  }
});