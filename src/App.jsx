import { Routes, Route } from "react-router-dom";

import SigninPage from "./Pages/SigninPage";
import SignUpPage from "./Pages/SignUpPage";
import Homepage from "./Pages/Homepage";
import ProductDetail from "./Pages/ProductDetail";
import CartPage from "./Pages/CartPage";
import RegStorePage from "./Pages/RegStorePage";
import StorePage from "./Pages/StorePage";
import AdminPage from "./Pages/AdminPage";
import ScrollToTop from "./Components/Universal/ScrollToTop";
import BrowsePage from "./Pages/BrowsePage";
import ProfilePage from "./Pages/ProfilePage";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        <Route path="/" element={<Homepage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/detail" element={<ProductDetail />} />

        <Route path="/cart" element={<CartPage />} />
        <Route path="/register-store" element={<RegStorePage />} />

        <Route path="/store" element={<StorePage />} />

        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </>
  );
}

export default App;
