import { useState, useEffect } from "react";
import { FaChevronRight, FaMotorcycle } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VehicleCarousel from "../components/VehicleCarousel";
import { featuredVehicles, features } from "../utils/constants";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();
  // Only set up the interval if there's more than one vehicle
  useEffect(() => {
    // Check if there are multiple vehicles before setting up the interval
    if (featuredVehicles.length >= 4) {
      const interval = setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % featuredVehicles.length);
      }, 5000);

      // Clean up the interval on component unmount
      return () => clearInterval(interval);
    }
  }, []);

  return (
    <div className="min-h-screen font-sans bg-white text-gray-800 montserrat">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 py-20">
          <div className="flex flex-col justify-center items-start ">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
              <span>Premium Quality</span>
              <br />
              <span className="text-red-600">Tricycles & Parts</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-xl montserrat">
              Discover our wide range of two and three-wheeled vehicles,
              tuk-tuks, and genuine spare parts.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="bg-red-600 text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition"
              >
                View Product Gallery <FaChevronRight className="inline ml-2" />
              </Link>
              <Link
                to="/contact"
                className="bg-gray-100 text-red-700 px-6 py-3 rounded-md font-medium hover:bg-gray-200 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="w-full h-80 lg:h-full">
            <img
              src="/landing-img.jpg"
              alt="Tricycle Hero"
              className="w-full h-full object-cover object-center rounded-md shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 raleway">
              Featured Vehicles
            </h2>
            <p className="text-xl text-gray-600 mt-2 montserrat">
              Explore our top-selling models and latest additions
            </p>
          </div>

          <div className="overflow-hidden">
            <VehicleCarousel
              items={featuredVehicles}
              autoSlide={true}
              autoSlideInterval={3000}
              renderItem={(product, index) => (
                <div className="w-full h-full p-4 flex flex-col items-center justify-between bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover rounded-lg mb-4"
                  />
                  <div className="text-center">
                    <h3 className="text-lg font-bold mb-2 text-gray-800">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4">
                      {product.description.length > 100
                        ? `${product.description.slice(0, 100)}...`
                        : product.description}
                    </p>
                    <button
                      className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition"
                      onClick={() =>
                        navigate(`/product-detail/`, {
                          state: { product },
                        })
                      }
                    >
                      View Details
                    </button>
                  </div>
                </div>
              )}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 raleway">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 mt-2 montserrat">
            We offer comprehensive solutions for all your tricycle needs
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-3 roboto_condensed">
            {features.map((feature, index) => (
              <div key={index}>
                <div className="flex justify-center">{feature.icon}</div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-gray-600 montserrat">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-red-900 text-white py-16 montserrat">
        <div className="max-w-7xl mx-auto px-4 lg:grid lg:grid-cols-2 lg:items-center gap-12">
          <div>
            <h2 className="text-3xl font-extrabold raleway">
              Ready to upgrade your ride?
            </h2>
            <p className="mt-4 text-lg text-red-100">
              Whether you're looking for a new vehicle or quality spare parts,
              our team is ready to assist you.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="bg-white text-red-500 px-6 py-3 rounded-md font-medium hover:bg-red-50 transition"
              >
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="flex justify-center mt-10 lg:mt-0">
            <FaMotorcycle className="w-32 h-32 text-red-200" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
