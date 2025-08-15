import type { StepperProps } from "../../types/stepper";
import Dots from "./Dots";
import Numbers from "./Numbers";
import Progress from "./Progress";

export default function Stepper({
  totalSteps,
  step,
  className,
  variant = "numbers",
  orientation = "horizontal",
  width = "auto",
}: Readonly<StepperProps>) {
  return (
    <div
      className={`flex ${
        orientation === "vertical" ? "flex-col h-[30rem]" : "flex-row"
      } justify-between m-auto ${className}`}
      style={width === "auto" ? { width: "100%" } : { width: `${width}rem` }}
    >
      {Array.from({ length: totalSteps }, (_, index) => index).map((index) => (
        <div
          key={index}
          className={`flex w-full ${
            orientation === "vertical" ? "h-full flex-col" : "flex-row"
          } items-center `}
        >
          {variant === "numbers" && (
            <Numbers isActive={Math.max(step, 0) >= index}>
              {Number(index + 1)}
            </Numbers>
          )}
          {variant === "dots" && <Dots isActive={step >= index} />}
          {variant === "progress" && (
            <Progress
              step={index}
              isActive={step >= index}
              totalSteps={totalSteps}
            />
          )}
          {index < totalSteps - 1 && (
            <div
              className={`flex-1 ${
                orientation === "vertical" ? "h-full w-[1px]" : "h-[1px]"
              } bg-gray-500 relative`}
            >
              {orientation === "horizontal" ? (
                <span
                  className={`${
                    step > index ? "right-0" : "right-[100%]"
                  } absolute top-0 left-0  h-[1px] duration-400 bg-white transition-all`}
                />
              ) : (
                <span
                  className={`${
                    step > index ? "bottom-0" : "bottom-[100%]"
                  } absolute top-0 left-0 w-[1px] duration-400 bg-white transition-all`}
                />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
