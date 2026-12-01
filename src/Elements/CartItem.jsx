import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import axiosInstance from "../Api/axiosInstance";

function CartItem({ first, item }) {
  const [count, setCount] = useState(item?.quantity || 1);

  const handleUpdateStock = async () => {
    try {
      await axiosInstance.put(`/api/carts/${item._id}/quantity`, {
        quantity: count,
      });
      window.location.reload();
    } catch (error) {
      console.error("Error updating cart item quantity:", error);
    }
  };

  const handleDeleteItem = async () => {
    try {
      await axiosInstance.delete(`/api/carts/${item._id}`);
      window.location.reload();
    } catch (error) {
      console.error("Error deleting cart item:", error);
    }
  };

  return (
    <div
      className={`flex items-center justify-between py-4 ${first !== 0 ? "border-t-2 border-gray-200" : ""}`}
    >
      <div className="flex items-center space-x-4">
        <img
          src={item?.idProduct?.picture}
          alt="headset"
          className="h-25 w-25 rounded-lg object-cover"
        />
        <div>
          <h2 className="text-lg font-semibold">{item?.idProduct?.name}</h2>
          <div className="flex items-center gap-1 py-1">
            {[...Array(item?.idProduct?.rating || 0)].map((_, i) => (
              <img key={i} src="/star.png" alt="⭐" className="w-3" />
            ))}
          </div>
          <p className="mt-1 text-base font-bold">
            Rp {item?.idProduct?.price}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-end gap-6">
        <div className="flex gap-4">
          <button>
            <FontAwesomeIcon
              icon={faTrash}
              onClick={handleDeleteItem}
              className="fa-lg cursor-pointer text-red-500"
            />
          </button>
          <div className="flex items-center justify-center gap-6 rounded-4xl bg-gray-200 p-2 px-6">
            <FontAwesomeIcon
              icon={faMinus}
              className="cursor-pointer"
              onClick={() => {
                if (count > 1) setCount(count - 1);
              }}
            />
            <p className="w-5 text-center">{count}</p>
            <FontAwesomeIcon
              icon={faPlus}
              className="cursor-pointer"
              onClick={() => setCount(count + 1)}
            />
          </div>
        </div>
        <div
          onClick={handleUpdateStock}
          className="flex cursor-pointer items-center justify-center gap-6 rounded-4xl bg-gray-200 p-2 px-6"
        >
          <p>Update</p>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
