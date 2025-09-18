import React from "react";
import WorkerCategory from "./WorkerCategory";
import Image from "next/image";

const Index = () => {
  return (
    <div className="relative lg:h-[400px] h-[230px]">
      <WorkerCategory />
      <div className="absolute bottom-0 left-0 w-[150px] h-[150px] overflow-hidden">
        <Image src="/Ellipse12.png" alt="ellipse" width={400} height={400} />
      </div>
    </div>
  );
};

export default Index;
