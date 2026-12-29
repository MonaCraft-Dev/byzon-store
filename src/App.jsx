import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, BrowserRouter, Route } from "react-router-dom";
import Navbar from "./commponents/Navbar";
import Footer from "./commponents/Footer";
import axios from "axios";
import DataContext from "./context/DataContext";
import Cartcontext from "./context/Cartcontext";

const Home = lazy(() => import("./commponents/Home"));
const Products = lazy(() => import("./commponents/Products"));
const About = lazy(() => import("./commponents/About"));
const Contact = lazy(() => import("./commponents/contact"));
const Cart = lazy(() => import("./pages/Cart"));
const SingleProduct = lazy(() => import("./pages/SingleProduct"));
const App = () => {
  const [location, setLocation] = useState();
  const [hiden, setHiden] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const getlocation = async () => {
    try {
      const res = await axios.get("https://ipwho.is/");
      const { country, city } = res.data;
      setLocation({ country, city });
    } catch (error) {
      console.error("Unable to detect location:", error);
    }
  };
  useEffect(() => {
    getlocation();
  }, []);

  return (
    <div>
      <Cartcontext>
        {" "}
        <DataContext>
          <BrowserRouter>
            <Navbar
              location={location}
              setLocation={setLocation}
              hiden={hiden}
              setHiden={setHiden}
              dropdown={dropdown}
              setDropdown={setDropdown}
            />
            <Suspense
              fallback={
                <p className="my-20 text-center" role="status">
                  Loading page...
                </p>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/products/:id" element={<SingleProduct />} />
                <Route path="/About" element={<About />} />
                <Route path="/Contact" element={<Contact />} />
              </Routes>
            </Suspense>
            <Footer />
          </BrowserRouter>
        </DataContext>
      </Cartcontext>
    </div>
  );
};

export default App;
