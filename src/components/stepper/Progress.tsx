import type { StepperStyleTypes } from "../../types/stepper";

export default function Progress({
  step,
  isActive,
  totalSteps,
}: Readonly<StepperStyleTypes>) {
  const progress = Math.floor((step / (totalSteps - 1)) * 100);
  return (
    <div
      className={`text-xs border rounded-full flex justify-center items-center transition-all duration-300 ${
        isActive
          ? "border-white text-black bg-white w-[3rem] h-[3rem]"
          : "border-gray-500 text-gray-500 w-[1rem] h-[1rem]"
      }`}
    >
      {isActive && <span>{progress}%</span>}
    </div>
  );
}
