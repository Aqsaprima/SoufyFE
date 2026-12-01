import { faEllipsis } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function ReviewCard({ name, review, date }) {
  return (
    <div className="flex w-[48%] flex-col gap-4 rounded-xl border border-gray-300 p-4">
      <div className="flex items-center justify-between">
        <p className="font-bold">{name}</p>
        <FontAwesomeIcon
          icon={faEllipsis}
          className="scale-[1.2] text-gray-400"
        />
      </div>
      <p className="text-gray-500">{review}</p>
      <p className="font-semibold text-gray-500">Posted on {date}</p>
    </div>
  );
}
export default ReviewCard;
