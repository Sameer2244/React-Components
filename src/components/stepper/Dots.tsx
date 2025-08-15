import type { StepperStyleTypes } from "../../types/stepper";

export default function Dots({
  isActive,
}: Readonly<Omit<StepperStyleTypes, "step" | "totalSteps">>) {
  return (
    <div
      className={`rounded-full ${
        isActive
          ? "bg-white w-[1rem] h-[1rem]"
          : "bg-gray-500 w-[0.5rem] h-[0.5rem]"
      } transition-all duration-300 relative flex justify-center items-center`}
    >
      {isActive && <div className="dot" />}
    </div>
  );
}
