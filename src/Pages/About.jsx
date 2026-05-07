import {
  FaUsers,
  FaTrophy,
  FaHandshake,
  FaCheckCircle,
  FaHistory,
  FaGlobe,
  FaTools,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { leadTeam } from "../utils/constants";

const AboutPage = () => {
  const stats = [
    { label: "Years in Business", value: "15+" },
    { label: "Satisfied Customers", value: "5,000+" },
    { label: "Vehicle Models", value: "25+" },
    { label: "Service Centers", value: "8" },
  ];

  const values = [
    {
      icon: <FaCheckCircle className="w-8 h-8 text-red-600" />,
      title: "Quality",
      description:
        "We believe in delivering products that exceed expectations and stand the test of time.",
    },
    {
      icon: <FaHandshake className="w-8 h-8 text-red-600" />,
      title: "Reliability",
      description:
        "Our commitment to reliable service has earned us the trust of thousands of customers.",
    },
    {
      icon: <FaUsers className="w-8 h-8 text-red-600" />,
      title: "Customer-Centric",
      description:
        "We put our customers first in everything we do, from design to after-sales support.",
    },
  ];

  const milestones = [
    {
      year: "2024",
      title: "Company Founded",
      description:
        "Started with a small workshop specializing in tricycle repairs.",
    },
    {
      year: "2025",
      title: "First Showroom",
      description:
        "Opened our first dedicated showroom showcasing our own models.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 montserrat">
        {/* Hero Section */}
        <div className="bg-red-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold sm:text-5xl raleway">
                About Kainiu investments Limited
              </h1>
              <p className="mt-6 text-xl max-w-3xl mx-auto raleway ">
                We're dedicated to providing high-quality tricycles,
                motorcycles, tuk-tuks, and spare parts with exceptional service.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900 raleway">
                  Our Mission
                </h2>
                <div className="mt-6 text-lg text-gray-600 space-y-6">
                  <p>
                    At Kainiu Investments Limited, our mission is to
                    revolutionize urban transportation through innovative,
                    reliable, and affordable three-wheeled vehicles.
                  </p>
                  <p>
                    We strive to provide exceptional quality products that
                    enhance mobility while reducing environmental impact. Our
                    commitment extends to offering comprehensive after-sales
                    support and genuine spare parts to ensure our vehicles
                    remain dependable throughout their lifecycle.
                  </p>
                  <p>
                    Through continuous innovation and customer-centric approach,
                    we aim to be the preferred choice for tricycles,
                    motorcycles, and tuk-tuks worldwide.
                  </p>
                </div>
              </div>
              <div className="mt-10 lg:mt-0 lg:ml-10">
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src="/assets/sales_team.jpg"
                    alt="Our team at work"
                    className="rounded-lg shadow-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-red-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold">By the Numbers</h2>
              <p className="mt-4 text-xl">
                Our achievements throughout the years
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-red-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 raleway">
                Our Values
              </h2>
              <p className="mt-4 text-xl text-gray-600">
                The principles that guide everything we do
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-8 shadow-md"
                >
                  <div className="flex justify-center mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 text-center">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-gray-600 text-center">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our History */}
        <div className="bg-gray-100 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 raleway">
                Our Journey
              </h2>
              <p className="mt-4 text-xl text-gray-600">
                Key milestones in our company's history
              </p>
            </div>
            <div className="mt-12 relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-red-200"></div>

              {/* Timeline Events */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`relative flex flex-col md:flex-row ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Year Marker */}
                    <div className="md:w-1/2"></div>

                    {/* Center Dot */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-red-900 border-4 border-white shadow"></div>

                    {/* Content */}
                    <div className="md:w-1/2 md:px-8">
                      <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="inline-block px-4 py-1 rounded-full font-bold text-white bg-red-600 mb-4">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 text-gray-600">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        {/* <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 raleway">
                Our Leadership Team
              </h2>
              <p className="mt-4 text-xl text-gray-600">
                Meet the experts behind our success
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {leadTeam.map((person, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-gray-900">
                    {person.name}
                  </h3>
                  <p className="text-red-600 font-medium">{person.role}</p>
                  <p className="mt-3 text-gray-600 text-center">{person.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div> */}

        {/* Global Presence */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900 raleway">
                  Assembling Excellence
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  Behind every vehicle is a team of skilled professionals
                  committed to precision, performance, and quality.
                </p>
                <div className="mt-8">
                  <FaTools className="w-16 h-16 text-red-600" />
                </div>
                <div className="mt-6">
                  <p className="text-gray-600">
                    Our dedicated assembly team combines hands-on expertise with
                    cutting-edge technology to ensure every vehicle meets
                    international standards. Through streamlined processes and
                    continuous improvement, we guarantee both speed and accuracy
                    in production.
                  </p>
                </div>
              </div>
              <div className="mt-10 lg:mt-0">
                <img
                  src="/assets/group_assemblers.jpg"
                  alt="Our skilled assembly team at work"
                  className="rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-red-900">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 lg:py-20">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl raleway">
                  Ready to join the Kainiu family?
                </h2>
                <p className="mt-3 max-w-3xl text-lg text-red-100">
                  Whether you're looking for a new vehicle or quality spare
                  parts, our team is ready to assist you. Visit our showroom or
                  contact us today.
                </p>
              </div>
              <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0 lg:justify-end">
                <div className="inline-flex rounded-md shadow">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-red-600 bg-white hover:bg-red-50 transition duration-300"
                  >
                    Contact Us Today
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
