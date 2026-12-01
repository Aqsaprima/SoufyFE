import { useEffect, useState } from "react";
import axiosInstance from "../../Api/axiosInstance";
import AdminOrdersTable from "../../Elements/AdminElement/AdminOrdersTable";

function ManageOrders() {
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    const fetchCarts = async () => {
      try {
        const response = await axiosInstance.get("/api/carts/grouped");
        setCarts(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCarts();
  }, []);
  return (
    <div className="no-scrollbar h-screen w-4/5 overflow-scroll bg-gray-200 p-6 text-[#404040]">
      <h1 className="text-2xl font-bold">Manage Orders</h1>
      <div className="mt-6 min-h-20 w-full rounded-2xl bg-white p-5">
        <table className="w-full">
          <thead className="w-full bg-gray-200">
            <tr>
              <td className="py-3 pl-3 font-semibold">No</td>
              <td className="py-3 pl-3 font-semibold">Account Name</td>
              <td className="py-3 pl-3 font-semibold">Email</td>
              <td className="py-3 pl-3 font-semibold">Product Name</td>
              <td className="py-3 pl-3 font-semibold">Quantity</td>
              <td className="py-3 pl-3 font-semibold">Price</td>
              <td className="py-3 pl-3 font-semibold">Total Price</td>
              <td className="py-3 pl-3 font-semibold">action</td>
            </tr>
          </thead>
          <tbody>
            {carts?.map((cart, index) => (
              <AdminOrdersTable key={index} no={index + 1} data={cart} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default ManageOrders;
