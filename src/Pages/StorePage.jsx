import { useEffect, useState } from "react";
import { Link } from "react-router";
import Cookies from "js-cookie";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import FormAddProduct from "../Components/FormAddProduct";
import StoreItem from "../Elements/StoreItem";
import axiosInstance from "../Api/axiosInstance";

function StorePage() {
  const [storeItem, setStoreItem] = useState([]);

  useEffect(() => {
    const fetchStoreItems = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/products/store/${Cookies.get("storeId")}`,
        );
        setStoreItem(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchStoreItems();
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col gap-5 bg-gray-200 p-6 text-black">
      <div className="flex items-center justify-between gap-4 px-20">
        <Link to={"/"} className="flex items-center gap-4">
          <FontAwesomeIcon icon={faArrowLeft} className="fa-xl pt-1" />
          <p className="text-2xl font-bold">Back</p>
        </Link>
        <Link to={"/"}>
          <img src="logoSamping.png" alt="" className="h-12" />
        </Link>
        <h1 className="text-center text-3xl font-bold">
          {Cookies.get("storeName")}
        </h1>
      </div>

      <div className={`flex gap-6 ${storeItem.length < 1 && "justify-center"}`}>
        {storeItem.length > 0 && (
          <div className="h-fit w-3/5 rounded-2xl bg-white px-5 py-1">
            {storeItem?.map((item, index) => (
              <StoreItem key={index} first={index == 0 ? 0 : 1} item={item} />
            ))}
          </div>
        )}

        <div className="h-fit w-2/5 rounded-2xl bg-white p-7">
          <FormAddProduct isAdd={true} />
        </div>
      </div>
    </div>
  );
}
export default StorePage;
