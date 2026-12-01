import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

function FormAddReview({ closeForm, submitForm }) {
  const [formData, setFormData] = useState({
    comment: "",
    rating: 0,
  });

  return (
    <form
      className="flex flex-col gap-4 rounded-2xl text-black"
      onSubmit={(e) => submitForm(e, formData)}
    >
      <div className="mb-5 flex items-center justify-between text-2xl font-semibold">
        <h1>Add Review</h1>
        <FontAwesomeIcon
          icon={faXmark}
          className="cursor-pointer"
          onClick={closeForm}
        />
      </div>

      <textarea
        name="comment"
        placeholder="Write Your Review Here"
        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
        className="border-b border-gray-500 p-2 focus:outline-none"
        required
      ></textarea>

      <input
        type="number"
        name="rating"
        placeholder="Product Rating (1 - 5)"
        onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
        className="no-scrollbar overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
        required
      />

      <input
        type="submit"
        value="Add Product"
        className="mt-7 cursor-pointer rounded-xl bg-[#404040] p-2 font-semibold text-white"
      />
    </form>
  );
}

export default FormAddReview;
