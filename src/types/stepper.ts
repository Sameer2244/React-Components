export interface StepperProps {
  totalSteps: number;
  step: number;
  className?: string;
  variant?: "dots" | "numbers" | "progress";
  orientation?: "vertical" | "horizontal";
  width?: number | "auto";
}
