import { useEffect, useState } from "react";

import Card from "../Elements/Card";
import axiosInstance from "../Api/axiosInstance";

function ProductScroll({ title }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetch8Random = async () => {
      try {
        const response = await axiosInstance.get("/api/products/random");
        setProducts(response.data);
      } catch (err) {
        console.error("Login error:", err);
      }
    };

    fetch8Random();
  }, []);

  return (
    <div className="border-gray w-full bg-white px-20 py-5 text-black">
      <h1 className="pl-4 text-2xl font-bold">{title}</h1>
      <div className="no-scrollbar mt-5 flex gap-6 overflow-x-auto px-4 pt-4 pb-8">
        {products.map((product, index) => (
          <Card key={index} product={product} />
        ))}
      </div>
    </div>
  );
}
export default ProductScroll;
