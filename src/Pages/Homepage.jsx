import Taskbar from "../Components/Universal/Taskbar";
import HeroSection from "../Components/homepage/HeroSection";
import ProductScroll from "../Components/ProductScroll";
import BestSeller from "../Components/homepage/BestSeller";
import Specialty from "../Components/homepage/Specialty";
import Footer from "../Components/Universal/Footer";

function Homepage() {
  return (
    <>
      <Taskbar />
      <HeroSection />
      <ProductScroll title="New Arrivals" />
      <BestSeller />
      <Specialty />
      <Footer />
    </>
  );
}
export default Homepage;
