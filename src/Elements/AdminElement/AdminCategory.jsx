import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import axiosInstance from "../../Api/axiosInstance";

function AdminCategory({ no, cat, catId }) {
  const handleDeleteCategory = async () => {
    try {
      await axiosInstance.delete(`/api/categories/${catId}`);
      window.location.reload();
    } catch (error) {
      console.error("Error deleting cart item:", error);
    }
  };

  return (
    <tr>
      <td className="py-3 pl-3">{no}</td>
      <td className="py-3 pl-3">{cat}</td>
      <td className="py-3 pl-3">
        <FontAwesomeIcon
          icon={faTrash}
          className="fa-xl cursor-pointer text-red-500"
          onClick={handleDeleteCategory}
        />
      </td>
    </tr>
  );
}
export default AdminCategory;
