import { useState } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: 2999, category: "Electronics" },
    { id: 2, name: "Smart Watch Series X", price: 4999, category: "Wearables" },
    { id: 3, name: "Mechanical Gaming Keyboard", price: 3499, category: "Accessories" },
    { id: 4, name: "4K Monitor 27-inch", price: 18999, category: "Displays" },
    { id: 5, name: "Noise Cancelling Earbuds", price: 6999, category: "Audio" },
    { id: 6, name: "Portable SSD 1TB", price: 8999, category: "Storage" },
    { id: 7, name: "Ergonomic Office Chair", price: 15999, category: "Furniture" },
    { id: 8, name: "USB-C Docking Station", price: 4599, category: "Peripherals" },
  ];

  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  let filteredProducts = products.filter(
    (p) => category === "All" || p.category === category
  );

  if (sortOrder === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div>
      <h2>Products</h2>
      <p>Browse, filter and sort products</p>

      {/* Filters */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
        <div>
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Sort by Price</label>
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="none">None</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
          </select>
        </div>
      </div>

      {/* Products */}
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}

export default Home;
