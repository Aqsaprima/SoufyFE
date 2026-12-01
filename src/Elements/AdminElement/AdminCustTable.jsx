import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import axiosInstance from "../../Api/axiosInstance";
import { useNavigate } from "react-router";

function AdminCustTable({ no, data }) {
  const navigate = useNavigate();
  const handleDelete = async () => {
    await axiosInstance.delete(`/api/accounts/${data?._id}`);
    navigate(0);
  };
  return (
    <tr>
      <td className="py-3 pl-3">{no}</td>
      <td className="py-3 pl-3">{data?.name}</td>
      <td className="py-3 pl-3">{data?.email}</td>
      <td className="py-3 pl-3">{data?.role}</td>
      <td className="py-3 pl-3">
        <FontAwesomeIcon
          icon={faTrash}
          onClick={handleDelete}
          className="fa-xl cursor-pointer text-red-500"
        />
      </td>
    </tr>
  );
}
export default AdminCustTable;
