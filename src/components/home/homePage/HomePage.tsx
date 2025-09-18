import React from "react";
// import Container from "../shared/container/Container";
import HeroSection from "./heroSection/HeroSection";
import WorkerCategory from "./workerCategory/WorkerCategory";
import Image from "next/image";
import TopRatedWorker from "./topRatedWorker/TopRatedWorker";
import HowWork from "./HowWork/HowWork";
import SuggestionTips from "./suggestionTips/SuggestionTips";
import ReviewSection from "./reviewSection/ReviewSection";
import QuestionSection from "./questionSection/QuestionSection";

const HomePage = () => {
  return (
    <div className="bg-white">
      <HeroSection
        imageSrc="/cleaning-workers-doing-general-cleaning-apartment.png"
        imageAlt="Hero background image"
        title="কর্ম ও কর্মী এখানেই"
      />
      <div className="relative ">
        <WorkerCategory />
        <div className="absolute bottom-0 left-0 ">
          <Image src="/Ellipse12.png" alt="ellipse" width={400} height={400} />
        </div>
      </div>
      <TopRatedWorker />
      <HowWork />
      <SuggestionTips />
      <ReviewSection />
      <QuestionSection />
    </div>
  );
};

export default HomePage;
