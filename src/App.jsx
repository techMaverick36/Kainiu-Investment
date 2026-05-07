import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import GalleryPage from "./Pages/Gallery";
import AboutPage from "./Pages/About";
import ContactPage from "./Pages/Contact";
import ProductDetails from "./components/ProductDetails";
import dotenv from "dotenv";
import CareersPage from "./Pages/careers";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/product-detail/" element={<ProductDetails />} />
        <Route path="/careers/" element={<CareersPage />} />
      </Routes>
    </Router>
  );
};

export default App;
