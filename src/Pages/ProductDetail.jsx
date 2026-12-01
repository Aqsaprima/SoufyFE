import { useLocation } from "react-router";

import Taskbar from "../Components/Universal/Taskbar";
import ProductDesc from "../Components/ProductDetail/ProductDesc";
import Reviews from "../Components/ProductDetail/Reviews";
import ProductScroll from "../Components/ProductScroll";
import Footer from "../Components/Universal/Footer";

function ProductDetail() {
  const location = useLocation();
  const { product } = location.state || {};
  return (
    <>
      <Taskbar />
      <ProductDesc product={product} />
      <Reviews idProduct={product?._id} />
      <ProductScroll title="You might also like" />
      <Footer />
    </>
  );
}
export default ProductDetail;
