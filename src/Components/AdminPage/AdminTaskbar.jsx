import { Link } from "react-router";

function AdminTaskbar({ changeMode, mode }) {
  return (
    <div className="flex h-screen w-1/5 flex-col items-center bg-white px-10 pt-10 text-[#404040]">
      <Link to="/" className="mb-20">
        <img src="logoAtas.png" alt="" className="w-30" />
      </Link>

      <div className="flex w-40 flex-col gap-5">
        <p
          onClick={() => changeMode(0)}
          className={`${mode === 0 ? "scale-105 font-bold" : "text-gray-500"} cursor-pointer duration-300`}
        >
          Manage Customer
        </p>
        <p
          onClick={() => changeMode(1)}
          className={`${mode === 1 ? "scale-105 font-bold" : "text-gray-500"} cursor-pointer duration-300`}
        >
          Manage Category
        </p>
        <p
          onClick={() => changeMode(3)}
          className={`${mode === 3 ? "scale-105 font-bold" : "text-gray-500"} cursor-pointer duration-300`}
        >
          Manage Orders
        </p>
        <p
          onClick={() => changeMode(4)}
          className={`${mode === 4 ? "scale-105 font-bold" : "text-gray-500"} cursor-pointer duration-300`}
        >
          Manage Book Guest
        </p>
        <p
          onClick={() => changeMode(2)}
          className={`${mode === 2 ? "scale-105 font-bold" : "text-gray-500"} cursor-pointer duration-300`}
        >
          Approve New Store
        </p>
        <Link to="/" className="cursor-pointer font-bold text-gray-400">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
export default AdminTaskbar;
