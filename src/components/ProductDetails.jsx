import { useNavigate, useLocation, Link } from "react-router-dom";

export default function ProductDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { product } = location.state || {};

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500 text-lg">Product not found.</p>
      </div>
    );
  }

  const {
    name,
    description,
    price,
    image,
    specs = {},
    highlights = [],
    availability,
    warranty,
    financingOptions,
  } = product;

  return (
    <div className="max-w-7xl mx-auto p-6 montserrat">
      <button
        onClick={() => navigate(-1)}
        className="text-red-600 hover:underline mb-6 flex items-center gap-2 text-sm"
      >
        ← Back to Products
      </button>

      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 grid md:grid-cols-2 gap-10">
        {/* Left Side - Image */}
        <div className="flex flex-col gap-6">
          <img
            src={image}
            alt={name}
            className="w-full h-96 object-cover rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
          />
          <div className="text-3xl font-bold text-red-600">{price}</div>
        </div>

        {/* Right Side - Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{name}</h1>
            <p className="text-gray-700 text-base leading-relaxed mb-6">
              {description}
            </p>

            {/* Highlights */}
            {highlights.length > 0 && (
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Key Features
                </h2>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {highlights.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specs */}
            {Object.keys(specs).length > 0 && (
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Specifications
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-gray-700 text-sm">
                  {Object.entries(specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between border-b pb-1"
                    >
                      <span className="capitalize font-medium">
                        {key.replace(/_/g, " ")}:
                      </span>
                      <span className="text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="grid gap-2 text-sm text-gray-700">
              {availability && (
                <p>
                  <span className="font-semibold">Availability:</span>{" "}
                  {availability}
                </p>
              )}
              {warranty && (
                <p>
                  <span className="font-semibold">Warranty:</span> {warranty}
                </p>
              )}
              {financingOptions && (
                <p>
                  <span className="font-semibold">Financing Options:</span>{" "}
                  {financingOptions}
                </p>
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-8">
            <Link
              to="/contact"
              className="bg-red-600 text-white text-lg px-8 py-3 rounded-xl shadow-md hover:bg-red-700 transition-all w-full"
            >
              Contact Seller
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
