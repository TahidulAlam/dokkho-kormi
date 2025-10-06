import React from "react";
import Container from "../container/Container";
import Image from "next/image";
import { BsInstagram, BsMailbox, BsTwitter } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { BiMapPin, BiPhoneIncoming } from "react-icons/bi";
import Decoration from "../ui/decoration/Decoration";

const services = [
  "পরিচ্ছন্নতা",
  "এসি সার্ভিস",
  "হেলথ কেয়ার",
  "ইলেকট্রিক",
  "প্লাম্বিং",
];

const legalInfo = ["শর্ত", "নিরাপত্তা", "লাইসেন্স"];

const socialLinks = [
  {
    href: "#",
    icon: <BsInstagram size={16} />,
    bg: "bg-green-600 hover:bg-green-700",
    label: "Instagram",
  },
  {
    href: "#",
    icon: <FaFacebook size={16} />,
    bg: "bg-blue-600 hover:bg-blue-700",
    label: "Facebook",
  },
  {
    href: "#",
    icon: <BsTwitter size={16} />,
    bg: "bg-blue-400 hover:bg-blue-500",
    label: "Twitter",
  },
];
const FooterContent = () => {
  return (
    <div className="bg-gradient-to-b from-[#F4F6F0] to-white lg:h-[506px] h-[746px] rounded-2xl">
      <Container className="transform translate-y-[105px] lg:translate-y-[205px] mx-4 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full">
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <Image src="/logo/Logo.png" width={104} height={42} alt="Logo" />
            </div>
            <p className="text-gray-600 max-w-md leading-relaxed">
              দক্ষতার সাথে কাজ করুন এবং সফলতা অর্জন করুন। <br />
              আমাদের সাথে থাকুন এবং এগিয়ে চলুন।
            </p>
            <div className="flex space-x-3 mt-4">
              {socialLinks.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  aria-label={item.label}
                  className={`w-8 h-8 ${item.bg} rounded-full flex items-center justify-center transition-colors`}
                >
                  {React.cloneElement(item.icon, {
                    className: "text-white",
                  })}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 w-full md:col-span-2">
            <div>
              <h3 className="font-semibold text-gray-800 mb-4">সেবা সমূহ</h3>
              <ul className="space-y-2">
                {services.map((service, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-4">আইনগত তথ্য</h3>
              <ul className="space-y-2">
                {legalInfo.map((item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:col-span-1">
            <h3 className="font-semibold text-gray-800 mb-4">যোগাযোগ</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-600">
                <BiPhoneIncoming size={16} className="mr-2 text-green-600" />
                <span>+880-1904544444</span>
              </div>
              <div className="flex items-center text-gray-600">
                <BsMailbox size={16} className="mr-2 text-green-600" />
                <span>contact@kormi@gmail.com</span>
              </div>
              <div className="flex items-start text-gray-600">
                <BiMapPin
                  size={16}
                  className="mr-2 mt-1 text-green-600 flex-shrink-0"
                />
                <span>Ka Fa Palace, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <Decoration
        src="/vector/footerVector/Group231.svg"
        alt="Decoration"
        preset="topLeft"
        className="-z-10 w-16 h-16 mt-10 ml-10"
        opacity="low"
        height={64}
        width={64}
      />
      <Decoration
        src="/vector/footerVector/Group231.svg"
        alt="Decoration"
        preset="bottomRight"
        className="-z-10 w-16 h-16 mb-10 mr-10"
        opacity="low"
        height={64}
        width={64}
      />
      <Decoration
        src="/vector/footerVector/Star8.png"
        alt="Decoration"
        preset="topRight"
        className="z-10 w-16 h-16 mt-10 mr-50"
        height={64}
        width={64}
      />
    </div>
  );
};

export default FooterContent;
