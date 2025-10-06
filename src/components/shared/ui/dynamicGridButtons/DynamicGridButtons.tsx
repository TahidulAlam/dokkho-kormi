import useEnToBnNum from "@/hooks/useEnToBnNum";
import { ArrowUp } from "lucide-react";
import React from "react";

interface ButtonData {
  value: number | string;
  label: string;
}

interface DynamicGridButtonsProps {
  data: ButtonData[];
}

const DynamicGridButtons: React.FC<DynamicGridButtonsProps> = ({ data }) => {
  const convert = useEnToBnNum();

  // Filter out items with empty or invalid values
  const filteredData = data.filter(
    (item) =>
      (typeof item.value === "number" && item.value > 0) ||
      (typeof item.value === "string" && item.value)
  );

  const getGridLayout = (length: number) => {
    switch (length) {
      case 1:
        return "grid-cols-1";
      case 2:
        return "grid-cols-2";
      case 3:
        return "grid-cols-3";
      case 4:
        return "grid-cols-2";
      case 5:
        return "grid-cols-2 md:grid-cols-3";
      default:
        return "grid-cols-1";
    }
  };

  const splitDataForFive = (data: ButtonData[]) => {
    if (data.length === 5) {
      return [data.slice(0, 2), data.slice(2, 5)];
    }
    return [data];
  };

  const rows = splitDataForFive(filteredData);

  return (
    <div className="w-full">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`grid ${getGridLayout(row.length)} gap-3 mb-3`}
        >
          {row.map((item, index) => (
            <button
              key={index}
              className="flex flex-col items-center justify-center gap-1 py-5 px-3 bg-strok text-black rounded text-md"
            >
              <div className="flex items-center gap-1 font-medium text-lg">
                <span>{convert(item.value)}</span>
                {["প্রোফাইল পৌঁছানো", "প্রোফাইল ক্লিক"].includes(item.label) &&
                  typeof item.value === "number" &&
                  item.value > 0 && <ArrowUp className="text-secondary" />}
              </div>
              <span className="text-gray-600 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DynamicGridButtons;
