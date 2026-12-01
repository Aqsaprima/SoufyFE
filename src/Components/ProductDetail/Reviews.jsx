import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faFilter } from "@fortawesome/free-solid-svg-icons";
import Cookies from "js-cookie";

import ReviewCard from "../../Elements/ReviewCard";
import { useEffect, useState } from "react";
import axiosInstance from "../../Api/axiosInstance";
import FormAddReview from "../FormAddReview";
import { useNavigate } from "react-router";

function Reviews({ idProduct }) {
  const [reviews, setReviews] = useState([]);
  const [isShow, setIsShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/reviews/product/${idProduct}`,
        );
        setReviews(response.data);
      } catch (error) {
        console.error("Error fetching Review:", error);
      }
    };

    fetchReview();
  }, []);

  const handleSubmit = async (e, data) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/api/reviews", {
        idAccount: Cookies.get("accountID"),
        idProduct: idProduct,
        comment: data.comment,
        rating: data.rating,
      });
      console.log("Form data:", data);
      setIsShow(false);
      navigate(0);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {isShow && (
        <div className="fixed top-0 left-0 z-50 flex h-screen w-screen items-center justify-center bg-black/40">
          <div className="w-150 rounded-2xl bg-white p-8">
            <FormAddReview
              closeForm={() => setIsShow(false)}
              submitForm={handleSubmit}
            />
          </div>
        </div>
      )}

      <div className="flex flex-col items-center justify-center bg-white px-15 text-black">
        <div className="mb-4 flex w-full text-center">
          <p className="w-1/3 border-b-2 border-gray-300 pb-4 text-gray-400">
            Product Details
          </p>
          <p className="w-1/3 border-b-2 border-black pb-4">Rating & Reviews</p>
          <p className="w-1/3 border-b-2 border-gray-300 pb-4 text-gray-400">
            FAQs
          </p>
        </div>

        <div className="flex w-full items-center justify-between px-4">
          <div className="font-semibold">
            All Reviews <span className="text-[12px] text-gray-400">(451)</span>
          </div>
          <div className="flex items-center gap-4">
            <FontAwesomeIcon
              icon={faFilter}
              className="rounded-4xl bg-gray-200 p-3"
            />
            <p className="rounded-4xl bg-gray-200 p-2 px-6">
              Latest <FontAwesomeIcon icon={faChevronDown} className="ml-2" />
            </p>
            <p
              className="cursor-pointer rounded-4xl bg-black p-2 px-6 text-white"
              onClick={() => {
                setIsShow(true);
              }}
            >
              Write a Review
            </p>
          </div>
        </div>

        <div className="mt-4 flex w-full flex-wrap justify-between gap-y-6">
          {reviews?.map((review, index) => (
            <ReviewCard
              key={index}
              name={review?.idAccount?.name}
              review={review?.comment}
              date={review?.month + " " + review?.day + ", " + review?.year}
            />
          ))}
        </div>

        <p className="mt-6 rounded-4xl border-2 border-gray-300 p-2 px-10">
          Load More Reviews
        </p>
      </div>
    </>
  );
}
export default Reviews;
