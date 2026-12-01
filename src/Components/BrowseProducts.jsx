import { useEffect, useState, Profiler } from "react";
import axiosInstance from "../Api/axiosInstance";
import Card from "../Elements/Card";

function BrowseProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchAllProduct = async () => {
      try {
        const response = await axiosInstance.get("/api/products/");
        setProducts(response.data.products);
      } catch (err) {
        console.error("Login error:", err);
      }
    };

    fetchAllProduct();
  }, []);

  const onRenderCallback = (
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime,
  ) => {
    if (performance.memory) {
      console.log("🔹 Memory AFTER render:");
      console.log("Used heap:", performance.memory.usedJSHeapSize, "bytes");
    } else {
      console.log("Browser tidak mendukung performance.memory");
    }
    console.log(`⚡ Render Profiling for: ${id}`);
    console.log(`Phase: ${phase}`);
    console.log(`Actual render time: ${actualDuration} ms`);
    console.log(`Base duration: ${baseDuration} ms`);
    console.log(`Commit time: ${commitTime}`);
  };

  return (
    <div className="border-gray w-full bg-[#ffeccc] px-20 pt-25 pb-15 text-black">
      <h1 className="text-2xl font-bold">Browse All Product</h1>
      <Profiler id="ProductGrid" onRender={onRenderCallback}>
        <div className="no-scrollbar mt-5 grid grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product, index) => (
            <Card key={product._id || index} product={product} />
          ))}
        </div>
      </Profiler>
    </div>
  );
}
export default BrowseProducts;
