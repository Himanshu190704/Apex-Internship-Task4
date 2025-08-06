const products = [
  { name: "Smartphone", category: "electronics", price: 300, rating: 4.5 },
  { name: "Jeans", category: "fashion", price: 50, rating: 4.0 },
  { name: "Laptop", category: "electronics", price: 800, rating: 4.8 },
  { name: "Watch", category: "accessories", price: 120, rating: 4.3 },
  { name: "T-Shirt", category: "fashion", price: 20, rating: 3.9 },
  { name: "Headphones", category: "electronics", price: 60, rating: 4.1 }
];

let filteredProducts = [...products];

function displayProducts() {
  const list = document.getElementById("productList");
  list.innerHTML = "";
  filteredProducts.forEach(p => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p class="price">$${p.price}</p>
      <p class="rating">⭐ ${p.rating}</p>
    `;
    list.appendChild(card);
  });
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  filteredProducts = (category === "all") 
    ? [...products] 
    : products.filter(p => p.category === category);
  sortProducts(); // maintain sorting after filtering
}

function sortProducts() {
  const sortOption = document.getElementById("sortOption").value;
  if(sortOption === "priceLow") filteredProducts.sort((a,b) => a.price - b.price);
  if(sortOption === "priceHigh") filteredProducts.sort((a,b) => b.price - a.price);
  if(sortOption === "rating") filteredProducts.sort((a,b) => b.rating - a.rating);
  displayProducts();
}

// Initial display
displayProducts();
