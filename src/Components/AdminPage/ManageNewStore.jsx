import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import AdminStore from "../../Elements/AdminElement/AdminStore";
import axiosInstance from "../../Api/axiosInstance";

function ManageNewStore() {
  const [closeForm, setCloseForm] = useState(false);
  const [catOption, setCatOption] = useState([]);
  const [stores, setStores] = useState([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [cat, setCat] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const response = await axiosInstance.get("/api/stores");
        setStores(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchCat = async () => {
      try {
        const response = await axiosInstance.get("/api/categories");
        setCatOption(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStore();
    fetchCat();
  }, []);

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/api/stores/", {
        email: email,
        name: name,
        category: cat,
      });
      navigate(0);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="no-scrollbar h-screen w-4/5 overflow-scroll bg-gray-200 p-6 text-[#404040]">
      <h1 className="text-2xl font-bold">Approve New Store</h1>
      <div className="flex items-start gap-5">
        <div
          className={`mt-6 min-h-20 rounded-2xl bg-white p-5 duration-300 ${closeForm ? "w-full" : "w-3/5"}`}
        >
          <table className="w-full">
            <thead className="w-full bg-gray-200">
              <tr>
                <td className="w-1/12 py-3 pl-3 font-semibold">No</td>
                <td className="w-2/12 py-3 pl-3 font-semibold">Name</td>
                <td className="w-2/12 py-3 pl-3 font-semibold">Email</td>
                <td className="w-2/12 py-3 pl-3 font-semibold">Store Name</td>
                <td className="w-2/12 py-3 pl-3 font-semibold">Category</td>
                <td className="w-2/12 py-3 pl-3 font-semibold">Status</td>
                <td className="w-1/12 py-3 pl-3 font-semibold">Actions</td>
              </tr>
            </thead>
            <tbody>
              {stores?.map((store, index) => (
                <AdminStore key={index} store={store} no={index + 1} />
              ))}
            </tbody>
          </table>
        </div>

        <div
          className={`mt-6 min-h-20 w-2/5 rounded-2xl bg-white p-5 ${closeForm ? "hidden" : ""}`}
        >
          <div className="flex items-center justify-between">
            <h2 className="mb-4 text-lg font-semibold">Add New Store</h2>
            <FontAwesomeIcon
              icon={faXmark}
              className="mb-3 cursor-pointer"
              onClick={() => setCloseForm(true)}
            />
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleAddStore}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            />
            <input
              type="text"
              name="storeName"
              placeholder="Store Name"
              onChange={(e) => setName(e.target.value)}
              className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            />
            <select
              name="category"
              onChange={(e) => setCat(e.target.value)}
              className="border-b border-gray-500 p-2 focus:outline-none"
              required
            >
              <option value="">Select Category</option>
              {catOption?.map((catOp, index) => (
                <option key={index} value={catOp?.name}>
                  {catOp?.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-blue-500 py-2 text-white hover:bg-blue-600"
            >
              Add Category
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default ManageNewStore;
