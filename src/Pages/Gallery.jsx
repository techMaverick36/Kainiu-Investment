import { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { categories, galleryItems } from "../utils/constants";
import { Link } from "react-router-dom";

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (item) => {
    setSelectedImage(item);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 py-12 montserrat">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 raleway">
              Gallery
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Explore our collection of vehicles and spare parts
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center mt-8 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition duration-300 ${
                  activeCategory === category.id
                    ? "bg-red-600 text-white"
                    : "bg-white text-gray-700 hover:bg-red-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition duration-300"
                onClick={() => openLightbox(item)}
              >
                <div className="relative group cursor-pointer">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center transition duration-300">
                    <FaSearch
                      className="text-white opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition duration-300"
                      size={24}
                    />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mt-1">{item.description}</p>
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                    {categories.find((cat) => cat.id === item.category).name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filteredItems.length === 0 && (
            <div className="mt-10 text-center">
              <p className="text-gray-500">No items found in this category.</p>
            </div>
          )}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            onClick={closeLightbox}
          >
            <div
              className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-5xl w-full flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Section */}
              <div className="relative flex-1 bg-gray-100">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
                />
                <button
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition"
                  onClick={closeLightbox}
                >
                  <FaTimes className="text-gray-800 text-xl" />
                </button>
              </div>

              {/* Details Section */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-600 text-lg mb-4">
                    {selectedImage.description}
                  </p>

                  {/* Category Tag */}
                  {selectedImage.category &&
                  categories.find(
                    (cat) => cat.id === selectedImage.category
                  ) ? (
                    <span className="inline-block mb-4 px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
                      {
                        categories.find(
                          (cat) => cat.id === selectedImage.category
                        )?.name
                      }
                    </span>
                  ) : (
                    <span className="inline-block mb-4 px-3 py-1 text-sm font-medium bg-gray-200 text-gray-700 rounded-full">
                      Unknown Category
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <div>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-lg font-semibold rounded-lg text-white bg-primary hover:bg-primary/90 transition"
                    onClick={closeLightbox}
                  >
                    Inquire About This Vehicle
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};
export default GalleryPage;
