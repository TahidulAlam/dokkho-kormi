import React from "react";
import Decoration from "../ui/decoration/Decoration";

const FooterCard = () => {
  return (
    <div className=" bg-primary flex items-center  lg:h-[298px] h-[333px] rounded-xl gap-10">
      <div className="flex flex-col w-full lg:flex-row items-center justify-between lg:mx-14 mx-0">
        <div className="flex items-center justify-center lg:w-1/2 w-full">
          <h2 className="text-white text-2xl font-semibold mb-6 lg:mb-0 text-center">
            আপনাদের জন্য আমাদের <br /> সাথে যুক্ত থাকুন
          </h2>
        </div>
        <div className="lg:w-1/2 w-full flex items-center justify-center">
          <form
            className="flex lg:gap-4 lg:w-md w-80 bg-white rounded-lg relative p-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="আপনার ইমেইল ঠিকানা"
              aria-label="আপনার ইমেইল ঠিকানা"
              className="flex-1 lg:px-4 lg:py-3 px-2 py-2 rounded-lg border-0 text-gray-700 placeholder-gray-500 focus:outline-none z-10"
            />

            <button
              type="submit"
              aria-label="সাবস্ক্রাইব করুন"
              className="bg-green-700 hover:bg-green-800 text-white lg:px-6 lg:py-3 px-2 py-2 rounded-lg font-medium transition-colors absolute right-2"
            >
              সাবস্ক্রাইব
            </button>
            <Decoration
              src="/vector/mailVector.png"
              alt="Mail Vector"
              preset="custom"
              opacity="medium"
              className="absolute w-[60px] h-[60px] -bottom-2 left-0 -z-30"
            />
          </form>
          <Decoration
            src="/vector/footerVector/Group2292.png"
            alt="Decoration"
            preset="center"
            className="z-10 w-full mt-2.5 opacity-30"
            opacity="medium"
            height={298}
            width={600}
          />
        </div>
      </div>
    </div>
  );
};

export default FooterCard;
