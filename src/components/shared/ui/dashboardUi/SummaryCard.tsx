import React from "react";

const SummaryCard: React.FC<{ title: string; value: string | number }> = ({
  title,
  value,
}) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <div className="text-sm text-gray-500 mb-2">{title}</div>
    <div className="text-3xl font-bold text-black">{value}</div>
  </div>
);

export default SummaryCard;
