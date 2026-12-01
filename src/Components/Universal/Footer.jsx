import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  return (
    <div className="flex w-screen flex-col justify-center bg-[#333] px-20 pt-10 text-white">
      <div className="flex justify-around gap-6 border-b border-black pb-10">
        <div className="flex w-1/4 flex-col gap-5">
          <p className="text-5xl font-bold">SOUFY</p>
          <p>experience music like never before.</p>
          <div className="flex gap-4 pl-4">
            <FontAwesomeIcon icon={faFacebookF} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faInstagram} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-2 text-[20px] font-bold">COMPANY</p>
          <p>About</p>
          <p>Features</p>
          <p>Works</p>
          <p>Career</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-2 text-[20px] font-bold">HELP</p>
          <p>Customer Support</p>
          <p>Delivery Details</p>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-2 text-[20px] font-bold">FAQ</p>
          <p>Account</p>
          <p>Manage Deliveries</p>
          <p>Orders</p>
          <p>Payments</p>
        </div>
      </div>
      <p className="py-3">Soufy &copy; 2025, All Right Reserved</p>
    </div>
  );
}
export default Footer;
