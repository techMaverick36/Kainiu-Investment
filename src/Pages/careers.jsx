import React, { useState } from "react";
import {
  FiUsers as Users,
  FiTrendingUp as TrendingUp,
  FiAward as Award,
  FiHeart as Heart,
  FiMapPin as MapPin,
  FiClock as Clock,
  FiDollarSign as DollarSign,
  FiChevronRight as ChevronRight,
  FiMail as Mail,
  FiPhone as Phone,
  FiBriefcase as Briefcase,
} from "react-icons/fi";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { benefits, companyValues, jobOpenings } from "../utils/constants";

const CareersPage = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <section className="bg-red-900 text-white text-center py-24">
        <h1 className="text-5xl font-extrabold">Careers at Kainiu</h1>
        <p className="mt-6 text-xl max-w-3xl mx-auto">
          Build your career with Uganda's leading investment firm.
        </p>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Why Join Us
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            At Kainiu, we value excellence, collaboration, and impact.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg text-center shadow hover:shadow-md transition"
              >
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Current Openings
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            Explore exciting opportunities to join our team.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobOpenings.map((job) => (
              <div key={job.id} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {job.title}
                </h3>
                <p className="text-sm text-red-900 font-medium mb-3">
                  {job.department}
                </p>
                <ul className="space-y-1 text-gray-600 mb-3">
                  <li className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" /> {job.location}
                  </li>
                  <li className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" /> {job.type}
                  </li>
                  <li className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-2" /> {job.experience}
                  </li>
                </ul>
                <p className="text-gray-700 text-sm line-clamp-3 mb-4">
                  {job.description}
                </p>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="w-full text-white bg-red-900 hover:bg-red-800 py-2 rounded-lg font-medium flex justify-center items-center"
                >
                  View Details <ChevronRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Benefits & Perks
          </h2>
          <p className="text-lg text-center text-gray-600 mb-10">
            Discover the rewards of working with us
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div
                key={i}
                className="bg-gray-100 text-gray-700 p-4 rounded-lg flex items-start"
              >
                <div className="w-2 h-2 mt-2 bg-red-900 rounded-full mr-3"></div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-900 text-white text-center">
        <h2 className="text-3xl font-bold">Ready to Join Us?</h2>
        <p className="mt-2 text-lg">
          Don’t see a role for you? Let’s still connect!
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <div className="flex items-center">
            <Mail className="w-5 h-5 mr-2" />{" "}
            careers.kai@kainiuinvestmentsltd.com
          </div>
          <div className="flex items-center">
            <Phone className="w-5 h-5 mr-2" /> HR: +256 744 688477 / +256 759
            841188
          </div>
        </div>
        <button className="mt-6 bg-white text-red-900 px-6 py-3 rounded-md font-semibold hover:bg-gray-100">
          <a href="mailto:careers.kai@kainiuinvestmentsltd.com">Send Resume</a>
        </button>
      </section>

      {selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedJob.title}
                </h3>
                <p className="text-red-900 font-medium">
                  {selectedJob.department}
                </p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <ul className="grid grid-cols-2 gap-4 text-gray-600 mb-6">
              <li className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" /> {selectedJob.location}
              </li>
              <li className="flex items-center">
                <Clock className="w-4 h-4 mr-2" /> {selectedJob.type}
              </li>
              <li className="flex items-center">
                <Briefcase className="w-4 h-4 mr-2" /> {selectedJob.experience}
              </li>
              {selectedJob.workingHours && (
                <li className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" /> {selectedJob.workingHours}
                </li>
              )}
              {selectedJob.applicationDeadline && (
                <li className="flex items-center">
                  📅{" "}
                  <span className="ml-2">
                    Deadline: {selectedJob.applicationDeadline}
                  </span>
                </li>
              )}
            </ul>

            <div className="mb-4">
              <h4 className="font-bold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-700">{selectedJob.description}</p>
            </div>

            {selectedJob.responsibilities && (
              <div className="mb-4">
                <h4 className="font-bold text-gray-900 mb-2">
                  Responsibilities
                </h4>
                <ul className="list-disc pl-5 text-gray-700 space-y-1">
                  {selectedJob.responsibilities.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-6">
              <h4 className="font-bold text-gray-900 mb-2">Requirements</h4>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                {selectedJob.requirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            {selectedJob.howToApply && (
              <div className="mb-6">
                <h4 className="font-bold text-gray-900 mb-2">How to Apply</h4>
                <p className="text-gray-700">{selectedJob.howToApply}</p>
              </div>
            )}

            {selectedJob.contactEmail && (
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  For inquiries, contact us via email:{" "}
                  <span className="text-red-700 font-medium">
                    {selectedJob.contactEmail}
                  </span>
                </p>
              </div>
            )}

            <div className="flex gap-4">
              <a
                href={`mailto:${
                  selectedJob.contactEmail || "careers@kainiu.co.ug"
                }`}
                className="flex-1 bg-red-900 text-white py-2 rounded-md text-center hover:bg-red-800"
              >
                Apply Now
              </a>
              <button
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-100"
                onClick={() => setSelectedJob(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CareersPage;
