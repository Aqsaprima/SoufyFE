import {
  faCartShopping,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import Cookies from "js-cookie";

function Taskbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [haveStore, setHaveStore] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setHaveStore(Cookies.get("hasStore") == "true" ? true : false);
    setIsLoggedIn(Cookies.get("token") ? true : false);
    setIsAdmin(Cookies.get("role") == "admin" ? true : false);
  }, []);

  const handleLogout = () => {
    Cookies.remove("accountID");
    Cookies.remove("email");
    Cookies.remove("name");
    Cookies.remove("role");
    Cookies.remove("storeId");
    Cookies.remove("token");
    Cookies.remove("hasStore");
    window.location.reload();
  };

  return (
    <div
      id="Taskbar"
      className={`fixed top-0 z-50 w-full bg-black/20 backdrop-blur-xs duration-300`}
    >
      {isLoggedIn == false && isVisible == true && (
        <div className="relative flex h-10 w-full items-center justify-center bg-white text-sm text-black">
          <p>
            Keep the product you want by{" "}
            <Link
              to="/signin"
              className="text-md cursor-pointer font-semibold text-blue-500"
            >
              Logging In
            </Link>
          </p>
          <FontAwesomeIcon
            icon={faXmark}
            onClick={() => setIsVisible(false)}
            className="absolute right-4 cursor-pointer text-black"
          />
        </div>
      )}

      <div className="flex items-center justify-between px-20 py-4">
        <div className="flex w-1/3 justify-center">
          <img src="logoSamping.png" alt="" className="h-8" />
        </div>

        <div className="w-min-1/3 flex justify-center gap-10 font-bold text-black">
          <Link to="/">Home</Link>
          <Link to="/browse" className="whitespace-nowrap">
            Browse Product
          </Link>
          {haveStore ? (
            <Link to="/store" className="whitespace-nowrap">
              My Store
            </Link>
          ) : (
            <Link to="/register-store" className="whitespace-nowrap">
              Register Store
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="whitespace-nowrap">
              Admin Page
            </Link>
          )}
        </div>

        <div className="flex w-1/3 items-center justify-center gap-6">
          <Link to="/profile">
            <FontAwesomeIcon icon={faUser} className="fa-lg text-black" />
          </Link>
          <Link to="/cart">
            <FontAwesomeIcon
              icon={faCartShopping}
              className="fa-lg text-black"
            />
          </Link>
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="cursor-pointer rounded-xl bg-gray-700 px-4 py-2 font-semibold duration-300 hover:bg-gray-800"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
export default Taskbar;
