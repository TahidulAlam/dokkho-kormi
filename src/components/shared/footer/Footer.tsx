import Image from "next/image";
import React from "react";
import { BiMapPin, BiPhoneIncoming } from "react-icons/bi";
import { BsInstagram, BsMailbox, BsTwitter } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import Container from "../container/Container";

export default function Footer() {
  return (
    <div className="w-full mt-40">
      <div className="relative px-8 z-30">
        <div className="absolute lg:-top-16 lg:left-1/2 left-4 right-4 lg:-translate-x-1/2 w-full lg:max-w-6xl h-[298px]  bg-primary rounded-lg shadow-lg p-8 text-center flex lg:flex-row flex-col items-center justify-center gap-20">
          <div>
            <h2 className="text-white text-2xl font-semibold mb-6">
              আপনাদের জন্য আমাদের <br /> সাথে যুক্ত থাকুন
            </h2>
          </div>
          <div>
            <div className="flex  gap-4 max-w-md mx-auto bg-white rounded-lg">
              <input
                type="email"
                placeholder="আপনার ইমেইল ঠিকানা"
                className="flex-1 px-4 py-3 rounded-lg border-0 text-gray-700 placeholder-gray-500"
              />
              <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                সাবস্ক্রাইব
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-72 relative ">
        <div className="px-8 py-12 absolute lg:top-10 top-2 lg:left-6 left-2 lg:right-6 right-2 bg-gradient-to-b from-[#F4F6F0] to-white bottom-2 lg:bottom-6 rounded-2xl flex justify-center items-center">
          <Container className="mx-auto mt-48">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                  সাধারণ তথ্য
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      কোম্পানি
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      আমাদের সেবা
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      গোপনীয়তা
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      শর্তাবলী
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      আমাদের সম্পর্কে
                    </a>
                  </li>
                </ul>
              </div> */}
              <div className="mb-12">
                <div className="flex items-center mb-4">
                  <Image
                    src="/logo.png"
                    width={104}
                    height={42}
                    alt="Logo"
                    className="hidden lg:block"
                  />
                </div>
                <p className="text-gray-600 max-w-md leading-relaxed">
                  দক্ষতার সাথে কাজ করুন এবং সফলতা অর্জন করুন।
                  <br />
                  আমাদের সাথে থাকুন এবং এগিয়ে চলুন।
                </p>
                <div className="flex space-x-3 mt-4">
                  <a
                    href="#"
                    className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors"
                  >
                    <BsInstagram size={16} className="text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <FaFacebook size={16} className="text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                  >
                    <BsTwitter size={16} className="text-white" />
                  </a>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                  সহায়তা কেন্দ্র
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      সহায়তা
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      পার্টনার
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      ক্যারিয়ার
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-4">আইনগত তথ্য</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      শর্ত
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      নিরাপত্তা
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-green-600 transition-colors"
                    >
                      লাইসেন্স
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-4">যোগাযোগ</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <BiPhoneIncoming
                      size={16}
                      className="mr-2 text-green-600"
                    />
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
            <div className=" border-gray-200 text-center">
              <p className="text-gray-500 text-sm">
                © 2025 Dokkhho Kormi. All rights reserved.
              </p>
            </div>
          </Container>
        </div>
        <div className="bg-primary lg:h-[360px] h-[124px] rounded-b-2xl "></div>
      </div>
    </div>
  );
}
