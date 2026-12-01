import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import axiosInstance from "../Api/axiosInstance";

function FormAddProduct({
  isAdd,
  data,
  closeForm,
  submitForm,
  updateForm,
  picturePlaceholder,
}) {
  const [fileName, setFileName] = useState("");
  const [catOption, setCatOption] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    idCategory: "",
    idStore: Cookies.get("storeId"),
    name: "",
    price: 0,
    stock: 0,
    desc: "",
    picture: null,
  });

  useEffect(() => {
    const fetchCat = async () => {
      try {
        const response = await axiosInstance.get("/api/categories");
        setCatOption(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCat();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "picture") {
      setFileName(e.target.files?.[0]?.name || "");
      setFormData({ ...formData, picture: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate(0);
    } catch (err) {
      console.error("Add Product Error:", err);
    }
  };

  return (
    <form
      className="flex flex-col gap-4 rounded-2xl text-black"
      onSubmit={isAdd ? handleAddProduct : submitForm}
    >
      <div className="mb-5 flex items-center justify-between text-2xl font-semibold">
        <h1>{isAdd ? "Add New" : "Edit"} Product</h1>
        {!isAdd && (
          <FontAwesomeIcon
            icon={faXmark}
            className="cursor-pointer"
            onClick={closeForm}
          />
        )}
      </div>

      <input
        type="text"
        name="name"
        onChange={isAdd ? handleChange : updateForm}
        value={!isAdd ? data?.name : formData.name}
        placeholder="Product Name"
        className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
        required
      />

      <input
        type="number"
        name="price"
        onChange={isAdd ? handleChange : updateForm}
        value={!isAdd ? data?.price : formData.price}
        placeholder="Product Price"
        className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
        required
      />

      <input
        type="number"
        name="stock"
        onChange={isAdd ? handleChange : updateForm}
        value={!isAdd ? data?.stock : formData.stock}
        placeholder="Stock"
        className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
        required
      />

      <select
        name="idCategory"
        onChange={isAdd ? handleChange : updateForm}
        value={!isAdd ? data?.idCategory : formData.idCategory}
        className="border-b border-gray-500 p-2 focus:outline-none"
        required
      >
        <option value="">Select Category</option>
        {catOption?.map((catOp, index) => (
          <option key={index} value={catOp?._id}>
            {catOp?.name}
          </option>
        ))}
      </select>

      <textarea
        name="desc"
        onChange={isAdd ? handleChange : updateForm}
        value={!isAdd ? data?.desc : formData.desc}
        placeholder="Product Description"
        className="border-b border-gray-500 p-2 focus:outline-none"
        required
      ></textarea>

      <div className="flex items-center gap-4">
        <input
          id="productImage"
          type="file"
          name="picture"
          onChange={isAdd ? handleChange : updateForm}
          accept="image/*"
          className="hidden"
          required
        />
        <label
          htmlFor="productImage"
          className="cursor-pointer rounded-xl bg-[#404040] px-4 py-2 whitespace-nowrap text-white"
        >
          Choose Image
        </label>
        <span className="text-sm text-gray-600">
          {(isAdd
            ? fileName
            : picturePlaceholder == ""
              ? data?.picture
              : picturePlaceholder) || "No file chosen"}
        </span>
      </div>

      <input
        type="submit"
        value="Add Product"
        className="mt-7 cursor-pointer rounded-xl bg-[#404040] p-2 font-semibold text-white"
      />
    </form>
  );
}

export default FormAddProduct;
