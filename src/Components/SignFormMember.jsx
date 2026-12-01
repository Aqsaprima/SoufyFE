import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import Cookies from "js-cookie";

import axiosInstance from "../Api/axiosInstance";

function SignFormMember({ mode }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeCategory, setStoreCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [catOption, setCatOption] = useState([]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axiosInstance.post("/api/accounts/login", {
        email,
        password,
      });

      Cookies.set("token", response.data.token, { expires: 7 });
      Cookies.set("accountID", response.data.account.id, {
        expires: 7,
      });
      Cookies.set("name", response.data.account.name, {
        expires: 7,
      });
      Cookies.set("email", response.data.account.email, {
        expires: 7,
      });
      Cookies.set("role", response.data.account.role, {
        expires: 7,
      });
      Cookies.set("hasStore", response.data.account.hasStore, {
        expires: 7,
      });
      Cookies.set("storeName", response.data.account.storeName, {
        expires: 7,
      });
      Cookies.set("storeId", response.data.account.storeId, {
        expires: 7,
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Compare password with repassword
    if (password !== repassword) {
      setError("Passwords do not match. Please try again.");
      setLoading(false);
      return;
    }

    try {
      const response = await axiosInstance.post("/api/accounts", {
        name,
        email,
        password,
      });

      // Redirect to sign in page
      navigate("/signin");
    } catch (err) {
      setError(
        err.response?.data?.message || "Signup failed. Please try again.",
      );
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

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

  const handleCreateStore = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const email = Cookies.get("email");

      const response = await axiosInstance.post("/api/stores", {
        email,
        name: storeName,
        category: storeCategory,
      });
      Cookies.set("hasStore", true, { expires: 7 });
      Cookies.set("storeId", response.data.storeId, { expires: 7 });
      Cookies.set("storeName", storeName, {
        expires: 7,
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create store. Please try again.",
      );
      console.error("Create store error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    if (mode === 1) {
      handleLogin(e);
    } else if (mode === 2) {
      handleSignup(e);
    } else if (mode === 3) {
      handleCreateStore(e);
    }
  };

  return (
    <div
      className={`flex flex-col items-center ${mode == 1 ? "gap-10" : "gap-5"}`}
    >
      <Link to="/">
        <img src="logoAtas.png" alt="" className="w-30" />
      </Link>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl border border-gray-500 bg-[#efefef] p-5 text-black"
      >
        <h1 className="text-3xl font-semibold">
          {mode == 1 ? "Sign In" : mode == 2 ? "Sign Up" : "Register Store"}
        </h1>

        {error && <p className="text-sm font-semibold text-red-500">{error}</p>}

        {mode != 3 && (
          <p className="font-semibold">
            {mode == 1
              ? "Don't have an account? "
              : "Already have an account? "}
            <Link to={mode == 1 ? "/signup" : "/signin"}>
              <span className="cursor-pointer text-blue-500">
                {mode == 1 ? "Sign up" : "Sign in"}
              </span>
            </Link>
          </p>
        )}

        {mode == 2 && (
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="no-scrollbar w-80 overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
            required
          />
        )}

        {mode != 3 && (
          <>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="no-scrollbar w-80 overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="no-scrollbar w-80 overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            />
          </>
        )}

        {mode == 2 && (
          <input
            type="password"
            name="repassword"
            placeholder="Re-enter Your Password"
            value={repassword}
            onChange={(e) => setRepassword(e.target.value)}
            className="no-scrollbar w-80 overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
            required
          />
        )}

        {mode == 3 && (
          <>
            <input
              type="text"
              name="storeName"
              placeholder="Your Store Name"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="no-scrollbar w-80 overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            />

            <select
              name="category"
              onChange={(e) => setStoreCategory(e.target.value)}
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

            {/* <input
              type="text"
              name="category"
              placeholder="Define what type of products will you sell?"
              value={storeCategory}
              onChange={(e) => setStoreCategory(e.target.value)}
              className="no-scrollbar w-80 overflow-x-scroll border-b border-gray-500 p-2 focus:outline-none"
              required
            /> */}
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 rounded-xl bg-[#404040] p-2 font-semibold text-white disabled:opacity-50"
        >
          {loading
            ? mode === 1
              ? "Signing In..."
              : mode === 2
                ? "Signing Up..."
                : "Creating Store..."
            : mode === 1
              ? "Sign In"
              : mode === 2
                ? "Sign Up"
                : "Create Store"}
        </button>
      </form>
    </div>
  );
}

export default SignFormMember;
