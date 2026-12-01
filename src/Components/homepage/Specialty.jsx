import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLock,
  faMoneyBill,
  faPhone,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

function Specialty() {
  return (
    <div className="flex justify-center gap-14 bg-white px-20 py-15 text-black">
      <div className="flex w-50 flex-col gap-1 rounded-md bg-[#e0e0e0] p-4">
        <FontAwesomeIcon icon={faTruck} className="fa-xl" />
        <h1 className="text-lg font-bold">Free Shipping</h1>
        <p className="text-xs text-gray-500">Order Above RP 100.000</p>
      </div>
      <div className="flex w-50 flex-col gap-1 rounded-md bg-[#e0e0e0] p-4">
        <FontAwesomeIcon icon={faMoneyBill} className="fa-xl" />
        <h1 className="text-lg font-bold">Money-back</h1>
        <p className="text-xs text-gray-500">30 days guarantee</p>
      </div>
      <div className="flex w-50 flex-col gap-1 rounded-md bg-[#e0e0e0] p-4">
        <FontAwesomeIcon icon={faLock} className="fa-xl" />
        <h1 className="text-lg font-bold">Secure Payment</h1>
        <p className="text-xs text-gray-500">100% Protected</p>
      </div>
      <div className="flex w-50 flex-col gap-1 rounded-md bg-[#e0e0e0] p-4">
        <FontAwesomeIcon icon={faPhone} className="fa-xl" />
        <h1 className="text-lg font-bold">Customer Support</h1>
        <p className="text-xs text-gray-500">24/7 Available</p>
      </div>
    </div>
  );
}
export default Specialty;
