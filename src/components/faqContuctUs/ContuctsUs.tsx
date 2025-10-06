"use client";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import Container from "../shared/container/Container";

const contactCards = [
  {
    icon: Mail,
    title: "Email Us",
    text: "info@electricservice.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    text: "+88 01XXX-XXXXXX",
  },
  {
    icon: MapPin,
    title: "Our Location",
    text: "Dhaka, Bangladesh",
  },
];

const ContactsUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // optionally reset
    setFormData({ name: "", phone: "", message: "" });
  };

  return (
    <div className="p-4">
      <Container>
        {/* Main Card */}
        <div className="overflow-hidden">
          <div className="grid lg:grid-cols-2 min-h-96 gap-4">
            {/* Left - Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-gradient-to-br from-yellow-200 via-yellow-300 to-yellow-200 p-8 lg:p-12 rounded-lg"
            >
              <div className="max-w-md">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2 leading-tight">
                  আমাদের সাথে যোগাযোগ
                </h1>
                <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-6">
                  করুন
                </h2>

                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="নাম"
                    aria-label="নাম"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white rounded-lg shadow-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="ফোন"
                    aria-label="ফোন"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white rounded-lg shadow-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <textarea
                    name="message"
                    placeholder="বার্তা"
                    aria-label="বার্তা"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-white rounded-lg shadow-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-green-700 transition-all duration-200"
                  >
                    পাঠান
                  </button>
                </div>
              </div>
            </form>

            {/* Right - Image */}
            <div className="relative bg-blue-500 min-h-80 lg:min-h-full rounded-lg">
              <Image
                src="/images/electricity.png"
                alt="sheva"
                fill
                className="object-cover rounded-lg"
                priority={false}
              />
              {/* Decorative cable overlays */}
              <div className="absolute inset-0 pointer-events-none">
                <div
                  className="absolute w-32 h-1 bg-black opacity-60 rounded"
                  style={{
                    top: "4rem",
                    left: "2rem",
                    transform: "rotate(12deg)",
                  }}
                />
                <div
                  className="absolute w-28 h-1 bg-black opacity-50 rounded"
                  style={{
                    top: "5rem",
                    left: "3rem",
                    transform: "rotate(-6deg)",
                  }}
                />
                <div
                  className="absolute w-36 h-1 bg-black opacity-40 rounded"
                  style={{
                    top: "6rem",
                    left: "1.5rem",
                    transform: "rotate(3deg)",
                  }}
                />
                <div
                  className="absolute w-24 h-1 bg-black opacity-50 rounded"
                  style={{
                    top: "8rem",
                    right: "3rem",
                    transform: "rotate(-12deg)",
                  }}
                />
                <div
                  className="absolute w-20 h-1 bg-black opacity-40 rounded"
                  style={{
                    top: "9rem",
                    right: "2rem",
                    transform: "rotate(8deg)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactCards.map(({ icon: Icon, title, text }, i) => (
            <div key={i} className="bg-strok rounded-lg p-6">
              <div className="flex flex-col items-start space-y-3">
                <div className="bg-white p-4 rounded-full">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">
                    {title}
                  </h3>
                  <p className="text-gray-600 text-sm">{text}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Map Card */}
          <div className="bg-strok rounded-lg">
            <iframe
              className="w-full h-[180px] rounded-lg"
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              frameBorder={0}
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              title="Google Map"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactsUs;
