import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MapView from "../components/map";
import { contactInfo, frequentlyAsked, socialLinks } from "../utils/constants";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";
import Spinner from "../components/spinner";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    title: "",
    message: "",
    isSubmitted: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      title: formData.title,
      message: formData.message,
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, // Correct this to template ID
        templateParams,
        import.meta.env.VITE_EMAILJS_USER_ID // Public key goes here
      )
      .then(
        () => {
          alert("Your message has been sent successfully");
          setFormData((prev) => ({
            ...prev,
            isSubmitted: true,
          }));

          // Reset form after 5 seconds
          setTimeout(() => {
            setFormData({
              name: "",
              email: "",
              phone: "",
              title: "",
              message: "",
              isSubmitted: false,
            });
          }, 5000);

          setIsSubmitting(false);
        },
        (err) => {
          console.error("FAILED...", err);
          alert("There was an error sending your message. Please try again.");
          setIsSubmitting(false);
        }
      );
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 montserrat">
        {/* Hero Section */}
        <div className="bg-red-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold sm:text-5xl raleway">
                Contact Us
              </h1>
              <p className="mt-6 text-xl max-w-3xl mx-auto">
                We'd love to hear from you. Reach out to our team with any
                questions or inquiries.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information Cards */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-16">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 flex flex-col h-full"
              >
                <div className="flex items-start mb-4">
                  <div className="p-3 bg-red-100 rounded-lg">{item.icon}</div>
                  <h3 className="ml-4 text-xl font-bold text-gray-900 mt-1 raleway">
                    {item.title}
                  </h3>
                </div>
                <div className="flex-grow">
                  {item.details.map((detail, i) => (
                    <p key={i} className="text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
                {item.action && (
                  <div className="mt-4">
                    <a
                      href={item.action}
                      className="text-red-600 hover:text-red-800 font-medium inline-flex items-center"
                    >
                      {item.actionText}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form and Map Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Send Us a Message
                </h2>

                {formData.isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="p-2 bg-green-100 rounded-full">
                        <FaCheck className="w-8 h-8 text-green-600" />
                      </div>
                    </div>
                    <h3 className="text-xl font-medium text-green-800">
                      Message Sent!
                    </h3>
                    <p className="mt-2 text-green-700">
                      Thank you for contacting us. We'll get back to you
                      shortly.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded-xl shadow-lg space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none focus:border-red-500 transition"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none focus:border-red-500 transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none focus:border-red-500 transition"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="title"
                          className="block text-sm font-semibold text-gray-700 mb-2"
                        >
                          title *
                        </label>
                        <select
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none focus:border-red-500 transition"
                        >
                          <option value="">Select a Subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="sales">Sales</option>
                          <option value="support">Technical Support</option>
                          <option value="parts">Spare Parts</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:outline-none focus:border-red-500 transition resize-none"
                      ></textarea>
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition"
                      >
                        Send Message
                        <Spinner display={isSubmitting} />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-2" id="map">
              <div className="bg-white rounded-lg shadow-lg p-8 h-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Our Location
                </h2>
                <div className="h-64 bg-gray-200 rounded-lg mb-6">
                  {/* In a real implementation, you would include a Google Maps or similar embed here */}
                  <div className="w-full h-full flex items-center justify-center bg-gray-300 rounded-lg">
                    <MapView />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Kainiu Investments Limited Headquarters
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Ndeeba, Central
                    <br />
                    Kampala, Uganda
                  </p>
                  <p className="mt-4 text-gray-600">
                    <strong>Nearby landmarks:</strong> Total Horizon Ndeeba
                    Service Station
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-xl text-gray-600">
                Find quick answers to common questions
              </p>
            </div>
            <div className="mt-12 max-w-3xl mx-auto">
              {frequentlyAsked.map((faq, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 py-6 last:border-b-0"
                >
                  <h3 className="text-lg font-medium text-gray-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                Connect With Us
              </h2>
              <p className="mt-4 text-gray-600">
                Follow us on social media for the latest updates, promotions,
                and news
              </p>
              <div className="mt-6 flex justify-center space-x-6">
                {socialLinks.map((social, index) => (
                  <Link
                    key={index}
                    href={social.url}
                    className="text-gray-400 hover:text-red-600 transition duration-300"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <span className="w-8 h-8 flex items-center justify-center">
                      {social.icon}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-red-900">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="md:flex md:items-center md:justify-between">
              <div className="md:flex-1">
                <h2 className="text-2xl font-bold text-white">
                  Subscribe to our newsletter
                </h2>
                <p className="mt-2 text-red-100">
                  Get updates on new models, promotions, and industry insights
                </p>
              </div>
              <div className="mt-6 md:mt-0 md:ml-6">
                <form className="sm:flex">
                  <label htmlFor="email-address" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="Enter your email"
                    className="w-full px-5 py-3 placeholder-red-500 bg-white focus:ring-red-500 focus:border-red-500 border-white rounded-md"
                  />
                  <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-red-600 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      Subscribe
                    </button>
                  </div>
                </form>
                <p className="mt-3 text-sm text-red-100">
                  We care about your data. Read our{" "}
                  <Link to="#" className="text-white underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactPage;
