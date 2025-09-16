import React from "react";
// import Container from "../shared/container/Container";
import HeroSection from "./heroSection/HeroSection";
import WorkerCategory from "./workerCategory/WorkerCategory";
import Image from "next/image";
import TopRatedWorker from "./topRatedWorker/TopRatedWorker";

const HomePage = () => {
  return (
    <div className="">
      <HeroSection
        imageSrc="/cleaning-workers-doing-general-cleaning-apartment.png"
        imageAlt="Hero background image"
        title="কর্ম ও কর্মী এখানেই"
      />
      <div className="relative lg:h-[400px] h-[230px]">
        <WorkerCategory />
        <div className="absolute bottom-0 left-0 w-[150px] h-[150px] overflow-hidden">
          <Image
            src="/Ellipse12.png"
            alt="ellipse"
            width={400}
            height={400}
            // className=""
          />
        </div>
      </div>
      <div>
        <TopRatedWorker />
      </div>
    </div>
  );
};

export default HomePage;
