const CardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl lg:p-4 p-2 border border-strok h-auto flex flex-col items-center justify-between text-center ml-1.5 lg:ml-0 animate-pulse">
      {/* Image Skeleton */}
      <div className="flex items-start w-full gap-3">
        <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-[140px] md:h-[140px] bg-gray-300 rounded-md mb-3" />
        <div className="flex flex-col items-start flex-1">
          {/* Name Skeleton */}
          <div className="h-6 w-32 bg-gray-300 rounded mb-2" />
          {/* Occupation Skeleton */}
          <div className="h-4 w-24 bg-gray-200 rounded mb-3" />
          {/* Stars Skeleton */}
          <div className="flex space-x-1 mb-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 w-4 bg-yellow-300 rounded" />
            ))}
          </div>
          {/* Rating number Skeleton */}
          <div className="h-4 w-10 bg-gray-200 rounded" />
        </div>
      </div>

      {/* Experience & Jobs Skeleton */}
      <div className="flex flex-col items-start w-full lg:my-6 my-3 gap-3">
        {[1, 2, 3].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full mt-1" />
            <div className="h-4 w-40 bg-gray-200 rounded" />
          </div>
        ))}
      </div>

      {/* Button Skeleton */}
      <div className="w-[147px] lg:w-[273px] h-9 lg:h-[52px] bg-gray-300 rounded-full" />
    </div>
  );
};

export default CardSkeleton;
