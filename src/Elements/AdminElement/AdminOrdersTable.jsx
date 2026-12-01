import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import axiosInstance from "../../Api/axiosInstance";
import { useNavigate } from "react-router";

function AdminOrdersTable({ no, data }) {
  const navigate = useNavigate();
  const handleDelete = async () => {
    await axiosInstance.delete(`/api/accounts/${data?._id}`);
    navigate(0);
  };
  return (
    <>
      {data?.cartItems?.map((item, index) => (
        <tr
          key={item.cartId}
          className={`${no - 1 > 0 && index == 0 && "border-t"}`}
        >
          {index === 0 && (
            <>
              <td className="py-3 pl-3" rowSpan={data.cartItems.length}>
                {no}
              </td>
              <td className="py-3 pl-3" rowSpan={data.cartItems.length}>
                {data.accountName}
              </td>
              <td className="py-3 pl-3" rowSpan={data.cartItems.length}>
                {data.accountEmail}
              </td>
            </>
          )}

          <td className="py-3 pl-3">{item.productName}</td>
          <td className="py-3 pl-3">{item.quantity}</td>
          <td className="py-3 pl-3">{item.price}</td>

          {index === 0 && (
            <>
              <td className="py-3 pl-3" rowSpan={data.cartItems.length}>
                {data.totalPrice}
              </td>
              <td className="py-3 pl-3" rowSpan={data.cartItems.length}>
                <FontAwesomeIcon
                  icon={faTrash}
                  onClick={handleDelete}
                  className="fa-xl cursor-pointer text-red-500"
                />
              </td>
            </>
          )}
        </tr>
      ))}
    </>
  );
}
export default AdminOrdersTable;
