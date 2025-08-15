import React from "react";

export default function Numbers({
  children,
  isActive,
}: Readonly<{ children: React.ReactNode; isActive: boolean }>) {
  return (
    <div
      className={`w-[3rem] h-[3rem] border rounded-full flex justify-center items-center transition-all duration-300 ${
        isActive
          ? "border-white text-black bg-white font-bold"
          : "border-gray-500 text-gray-500"
      }`}
    >
      {children}
    </div>
  );
}
