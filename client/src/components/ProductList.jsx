import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {products.map((p) => (
        <div key={p._id} className="border p-4 rounded shadow">
          <img src={p.image} alt={p.title} className="w-full h-40 object-cover" />
          <h2 className="text-lg font-bold">{p.title}</h2>
          <p>₹{p.price}</p>
          <Link to={`/product/${p._id}`} className="text-blue-600">View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
