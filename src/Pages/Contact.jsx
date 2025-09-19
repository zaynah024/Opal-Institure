import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { useState } from "react";
import { FiMapPin } from "react-icons/fi";
import { IoIosMail, IoMdPhonePortrait } from "react-icons/io";
import MappAddress from "../Components/MappAddress";
import {
  FaFacebookSquare,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

import { ContactFormApi } from "../Services/ContactFoemApi"; // useMutation hook

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  });

  const [responseMsg, setResponseMsg] = useState("");

  const { mutate, isPending } = ContactFormApi();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formPayload = new FormData();
    formPayload.append("name", formData.name);
    formPayload.append("email", formData.email);
    formPayload.append("phone_number", formData.phone);
    formPayload.append("message", formData.message);

    mutate(formPayload, {
      onSuccess: () => {
        setResponseMsg("Message sent successfully!");
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
          phone: "",
        });
      },
      onError: () => {
        setResponseMsg("Failed to send message. Please try again.");
        toast.error("Error Sending Contact Form");
      },
    });
  };

  return (
    <div className="flex flex-col items-center justify-center mt-16 w-full overflow-x-hidden">
      {/* Heading + Subheading */}
      <div className="text-center mb-0 px-4 w-full">
        <h2 className="text-3xl 2xl:text-4xl font-bold text-[#0F172A]">
          Contact Us
        </h2>
        <p className="text-[#59595A] mt-2 text-base 2xl:text-lg max-w-2xl mx-auto">
          Have any questions or need assistance? Get in touch with our team and
          we’ll be happy to help you.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:justify-between mt-10 p-6 sm:p-10 lg:p-14 gap-8 md:gap-16 w-full max-w-7xl">
        {/* Contact Form */}
<div className="bg-[#F1F4FF] w-full md:w-[90%] 2xl:w-[40%] py-8  px-4 sm:px-6 sm:py-10 2xl:py-16 rounded-lg">          <div className="w-full sm:w-[80%] mx-auto">
            <p className="text-xl sm:text-2xl 2xl:text-3xl text-center p-4 font-semibold">
              Contact Our Team Now For Any Queries
            </p>
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <input
                type="text"
                className="bg-white p-3 rounded w-full"
                placeholder="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                className="bg-white p-3 rounded w-full"
                placeholder="Your Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                className="bg-white p-3 rounded w-full"
                placeholder="Your Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                rows={4}
                placeholder="Your Message"
                className="bg-white p-3 rounded w-full"
                value={formData.message}
                onChange={handleChange}
                required
              />
              <button
                type="submit"
                className="bg-primary text-white px-8 py-2 rounded"
                disabled={isPending}
              >
                {isPending ? "Submitting..." : "Submit"}
              </button>
              {responseMsg && (
                <p className="text-sm text-center text-green-600 mt-2">
                  {responseMsg}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Contact Info & Map */}
        <div className="w-full lg:w-1/2 2xl:w-1/2">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-20 items-start w-full">
            {/* Location */}
            <div className="flex flex-col items-center justify-center w-full md:w-auto lg:w-52 text-center">
              <div className="flex justify-center text-primary text-2xl">
                <FiMapPin />
              </div>
              <p className="mt-2 text-sm sm:text-base">
                55PJ + 4FG, SERVICE Rd, Shaheenabad, Gujranwala, 52290, Pakistan
              </p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center justify-center w-full md:w-auto lg:w-36 text-center">
              <IoMdPhonePortrait className="text-primary text-3xl" />
              <a href="tel:+923301646951" className="mt-2">
                +92 330 1646951
              </a>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center justify-center w-full md:w-auto lg:w-48 text-center">
              <IoIosMail className="text-primary text-3xl" />
              <a href="mailto:info@opalinstitute.com" className="mt-2">
                info@opalinstitute.com
              </a>
            </div>
          </div>

          <div className="mt-8">
            <MappAddress />
          </div>

          <div className="flex justify-center md:justify-start text-2xl mt-4 gap-6">
            <FaTwitter className="text-primary" />
            <FaFacebookSquare className="text-primary" />
            <FaInstagram className="text-primary" />
            <FaLinkedin className="text-primary" />
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default ContactForm;
