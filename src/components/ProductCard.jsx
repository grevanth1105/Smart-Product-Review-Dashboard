import { Link } from "react-router-dom";

function ProductCard({ id, name, price, category }) {
  return (
    <Link
      to={`/product/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="card">
        <h3 style={{ color: "#f8fafc" }}>{name}</h3>
        <p>{category}</p>
        <p className="price">₹ {price}</p>
      </div>
    </Link>
  );
}

export default ProductCard;
