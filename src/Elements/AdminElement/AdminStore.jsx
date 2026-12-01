import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router";

import axiosInstance from "../../Api/axiosInstance";

function AdminStore({ no, store }) {
  const navigate = useNavigate();

  const handleChangeStatus = async (x) => {
    const storeId = store?._id;
    try {
      await axiosInstance.put(`/api/stores/${storeId}/status`, {
        status: x,
      });
      if (x == "rejected") {
        await axiosInstance.delete(`/api/stores/${storeId}`);
      }
      navigate(0);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <tr>
      <td className="py-3 pl-3">{no}</td>
      <td className="py-3 pl-3">{store?.idAccount?.name}</td>
      <td className="py-3 pl-3">{store?.idAccount?.email}</td>
      <td className="py-3 pl-3">{store?.name}</td>
      <td className="py-3 pl-3">{store?.category}</td>
      <td className="py-3 pl-3">{store?.status}</td>
      <td className="py-3 pl-3">
        <div className="flex items-end gap-4 pr-4">
          <FontAwesomeIcon
            icon={faCheck}
            onClick={() => {
              handleChangeStatus("accepted");
            }}
            className="fa-xl cursor-pointer text-green-500"
          />
          <FontAwesomeIcon
            icon={faXmark}
            onClick={() => {
              handleChangeStatus("rejected");
            }}
            className="fa-xl cursor-pointer text-red-500"
          />
        </div>
      </td>
    </tr>
  );
}
export default AdminStore;
