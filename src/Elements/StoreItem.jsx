import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router";
import { useState } from "react";
import Cookies from "js-cookie";
import axiosInstance from "../Api/axiosInstance";
import FormAddProduct from "../Components/FormAddProduct";

function StoreItem({ first, item }) {
  const [fileName, setFileName] = useState("");
  const [isShow, setIsShow] = useState(false);
  const [formData, setFormData] = useState({
    idCategory: item?.idCategory?._id,
    idStore: Cookies.get("storeId"),
    name: item?.name,
    price: item?.price,
    stock: item?.stock,
    desc: item?.desc,
    picture: item?.picture,
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "picture") {
      setFileName(e.target.files?.[0]?.name || "");
      setFormData({ ...formData, picture: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/api/products/${item?._id}`);
      navigate(0);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = async () => {
    try {
      setIsShow(true);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Form data sebelum update : ", formData);
      const response = await axiosInstance.put(
        `/api/products/${item?._id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      console.log(response.data);
      navigate(0);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {isShow && (
        <div className="fixed top-0 left-0 flex h-screen w-screen items-center justify-center bg-black/40">
          <div className="w-150 rounded-2xl bg-white p-8">
            <FormAddProduct
              isAdd={false}
              data={formData}
              picturePlaceholder={fileName}
              updateForm={handleChange}
              submitForm={handleSubmit}
              closeForm={() => {
                setIsShow(false);
              }}
            />
          </div>
        </div>
      )}
      <div
        className={`flex items-center justify-between py-4 ${first !== 0 ? "border-t-2 border-gray-200" : ""}`}
      >
        <div className="flex items-center space-x-4">
          <img
            src={item?.picture}
            alt="headset"
            className="h-25 w-25 rounded-lg object-cover"
          />
          <div>
            <h2 className="font-semibold">Name : </h2>
            <h2 className="font-semibold">Stock : </h2>
            <h2 className="font-semibold">Category : </h2>
            <h2 className="font-semibold">Price : </h2>
            <h2 className="font-semibold">Description : </h2>
          </div>
          <div>
            <h2 className="font-semibold">{item?.name}</h2>
            <h2 className="font-semibold">{item?.stock}</h2>
            <h2 className="font-semibold">{item?.idCategory?.name}</h2>
            <h2 className="font-semibold">
              Rp {new Intl.NumberFormat("id-ID").format(item?.price)}
            </h2>
            <h2 className="font-semibold">{item?.desc}</h2>
          </div>
        </div>

        <div className="flex items-end gap-4 pr-4">
          <FontAwesomeIcon
            icon={faPenToSquare}
            className="fa-xl cursor-pointer"
            onClick={handleEdit}
          />
          <FontAwesomeIcon
            icon={faTrash}
            className="fa-xl cursor-pointer text-red-500"
            onClick={handleDelete}
          />
        </div>
      </div>
    </>
  );
}

export default StoreItem;
