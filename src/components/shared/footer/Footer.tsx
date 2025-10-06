import React from "react";
import FooterCard from "./FooterCard";
import FooterContent from "./FooterContent";
// import Decoration from "../ui/decoration/Decoration";

const Footer = () => {
  return (
    <footer className="h-full  pt-11">
      <div className="relative lg:h-[679px] h-[1012px] w-full overflow-hidden">
        <div className="absolute top-0 lg:left-[428px] lg:right-[428px] left-8 right-8 z-20 ">
          <FooterCard />
          {/* <Decoration
            src="/vector/footerVector/Group229.png"
            alt="Decoration"
            preset="leftCenter"
            className="z-10 w-full h-full"
            height={300}
            width={500}
          /> */}
        </div>

        <div className="absolute  left-4 lg:left-6 right-4 lg:right-6 bottom-4 lg:bottom-6  z-10">
          <FooterContent />
        </div>

        <div className="absolute bg-primary w-full h-60 bottom-0 rounded-t-lg"></div>
      </div>
    </footer>
  );
};

export default Footer;
