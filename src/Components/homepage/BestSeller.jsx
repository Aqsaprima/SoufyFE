import { useEffect, useState } from "react";

import Card from "../../Elements/Card";
import axiosInstance from "../../Api/axiosInstance";

function BestSeller() {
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
    <div className="border-gray w-full bg-[#ffeccc] px-20 pt-10 pb-15 text-black">
      <h1 className="text-2xl font-bold">Best Sellers</h1>
      <div className="no-scrollbar mt-5 grid grid-cols-4 gap-x-6 gap-y-12">
        {products.map((product, index) => (
          <Card key={index} product={product} />
        ))}
      </div>
    </div>
  );
}
export default BestSeller;
