import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import CartItem from "../Elements/CartItem";
import axiosInstance from "../Api/axiosInstance";
import { useNavigate } from "react-router";

function CartItemPrice() {
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState([]);
  const navigate = useNavigate();
  const grossAmount =
    (cartItems?.totalPrice || 0) - (cartItems?.totalPrice || 0) / 10 + 5000;

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/carts/account/${Cookies.get("accountID")}`,
        );
        setCartItems(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCartItems();
  }, []);

  const handleSubmit = async () => {
    if (!window.snap) {
      alert("Midtrans Snap not loaded yet!");
      return;
    }

    const accountId = Cookies.get("accountID");
    const email = Cookies.get("email");
    const firstName = Cookies.get("name");

    try {
      const response = await axiosInstance.post("/api/payments/checkout", {
        accountId,
        items: cartItems.carts,
        grossAmount: cartItems.totalPrice,
        email,
        firstName,
      });

      const token = response.data.token;

      window.snap.pay(token, {
        onSuccess: function (result) {
          console.log("SUCCESS", result);

          // const invoiceUrl = `/api/payments/invoice/${result.order_id}/download`;
          // const link = document.createElement("a");
          // link.href = invoiceUrl;
          // link.download = `Invoice-${result.order_id}.pdf`;
          // document.body.appendChild(link);
          // link.click();
          // document.body.removeChild(link);

          alert("Payment success!");
          navigate("/");
        },
        onPending: function (result) {
          console.log("PENDING", result);
        },
        onError: function (result) {
          console.log("ERROR", result);
        },
        onClose: function () {
          console.log("User closed popup");
        },
      });
    } catch (error) {
      console.log(error);
      alert("Failed to proceed payment.");
    }
  };

  return (
    <div className="bg-white p-20 pt-20 text-black">
      <h1 className="mb-6 text-2xl font-bold">YOUR CART</h1>
      <div className="flex gap-8">
        <div className="h-fit flex-2 rounded-xl border bg-white px-4 py-1 shadow">
          {cartItems?.carts?.map((item, index) => (
            <CartItem key={index} first={index} item={item} />
          ))}
        </div>

        <div className="h-fit flex-1 rounded-xl border bg-white p-6 shadow">
          <h2 className="mb-6 text-xl font-bold">Order Summary</h2>
          <div className="mb-2 flex justify-between">
            <span>Subtotal</span>
            <span>Rp {cartItems?.totalPrice}</span>
          </div>
          <div className="mb-2 flex justify-between text-red-500">
            <span>Discount (-10%)</span>
            <span>Rp {cartItems?.totalPrice / 10}</span>
          </div>
          <div className="mb-2 flex justify-between">
            <span>Delivery Fee</span>
            <span>Rp 5000</span>
          </div>
          <div className="flex justify-between border-t-2 border-gray-200 pt-2 text-lg font-bold">
            <span>Total</span>
            <span>Rp {grossAmount}</span>
          </div>

          <button
            className="mt-4 w-full rounded-xl bg-black py-3 text-white"
            onClick={handleSubmit}
          >
            Go to Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItemPrice;
