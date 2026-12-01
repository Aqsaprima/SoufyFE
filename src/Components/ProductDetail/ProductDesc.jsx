import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faMinus,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router";
import Cookies from "js-cookie";

import axiosInstance from "../../Api/axiosInstance";

function ProductDesc({ product }) {
  const [count, setCount] = useState(1);
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    const idAccount = Cookies.get("accountID");
    try {
      await axiosInstance.post("api/carts", {
        idProduct: product._id,
        idAccount,
        quantity: count,
      });
      navigate("/cart");
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <>
      <div className="flex h-35 w-screen items-end gap-3 bg-white p-6 pl-15 text-black">
        <Link to={"/"} className="flex items-center gap-4">
          <FontAwesomeIcon icon={faArrowLeft} className="fa-xl pt-1" />
          <p className="text-2xl font-bold">Back</p>
        </Link>
      </div>
      <div className="flex gap-5 bg-white p-15 pt-0 text-black">
        <div className="flex w-1/2 gap-4">
          <div className="flex flex-col justify-around">
            <img
              src={product?.picture}
              alt=""
              className="h-30 w-30 object-contain"
            />
            <img
              src={product?.picture}
              alt=""
              className="h-30 w-30 object-contain"
            />
            <img
              src={product?.picture}
              alt=""
              className="h-30 w-30 object-contain"
            />
          </div>
          <img
            src={product?.picture}
            alt=""
            className="h-100 w-100 rounded-xl object-contain"
          />
        </div>

        <div className="flex w-1/2 flex-col gap-4">
          <p className="text-4xl font-black">{product?.name}</p>
          <div className="flex items-center gap-1 py-1">
            {[...Array(product?.rating || 0)].map((_, i) => (
              <img key={i} src="/star.png" alt="⭐" className="w-3" />
            ))}
          </div>
          <p className="text-xl font-semibold">RP {product?.price}</p>
          <p className="border-b border-gray-400 pb-4">{product?.desc}</p>
          <div className="flex gap-5 pt-2">
            <div className="flex items-center justify-center gap-6 rounded-4xl bg-gray-200 p-2 px-6">
              <FontAwesomeIcon
                icon={faMinus}
                className={count > 1 ? "cursor-pointer" : "cursor-not-allowed"}
                onClick={() => {
                  if (count > 1) {
                    setCount(count - 1);
                  }
                }}
              />
              <p className="w-5 text-center">{count}</p>
              <FontAwesomeIcon
                icon={faPlus}
                className="cursor-pointer"
                onClick={() => setCount(count + 1)}
              />
            </div>
            <button
              onClick={handleAddToCart}
              className="cursor-pointer rounded-4xl bg-black p-2 px-20 text-white"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDesc;
