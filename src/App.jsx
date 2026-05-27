import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Contact from "./Components/Contact";
import About from "./Components/About";
import { useEffect, useState } from "react";
import Carrt from "./Components/Carrt";

function App() {
  useEffect(() => {
    fetchingData();
  }, []);

  const [products, setproducts] = useState([]);
  // console.log(products);

  async function fetchingData() {
    try {
      const result = await fetch("https://fakestoreapi.com/products");
      const data = await result.json();
      // console.log(data);
      setproducts(data);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Carrt/>} />
      </Routes>
    </div>
  );
}

export default App;
