import { useEffect, useState } from "react";
import Cookies from "js-cookie";

import axiosInstance from "../../Api/axiosInstance";
import AdminCategory from "../../Elements/AdminElement/AdminCategory";
import { useNavigate } from "react-router";

function ManageCategory() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axiosInstance.get("/api/categories");
        setCategories(response.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCategory();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/api/categories", { name: name });
      setName("");
      navigate(0);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="no-scrollbar h-screen w-4/5 overflow-scroll bg-gray-200 p-6 text-[#404040]">
      <h1 className="text-2xl font-bold">Manage Category</h1>
      <div className="flex items-start gap-5">
        <div className="mt-6 min-h-20 w-3/5 rounded-2xl bg-white p-5">
          <table className="w-full">
            <thead className="w-full bg-gray-200">
              <tr>
                <td className="w-1/12 py-3 pl-3 font-semibold">No</td>
                <td className="w-8/12 py-3 pl-3 font-semibold">Category</td>
                <td className="w-1/12 py-3 pl-3 font-semibold">Action</td>
              </tr>
            </thead>
            <tbody>
              {categories?.map((category, index) => (
                <AdminCategory
                  key={index}
                  no={index + 1}
                  cat={category?.name}
                  catId={category?._id}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 w-2/5 rounded-2xl bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">Add New Category</h2>
          <form className="flex flex-col gap-4" onSubmit={handleAddCategory}>
            <input
              type="text"
              name="categoryName"
              placeholder="Category Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-500 py-2 text-white hover:bg-blue-600"
            >
              Add Category
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default ManageCategory;
