import { useState } from "react";
import "./App.css";
import Stepper from "./components/stepper/Stepper";

function App() {
  const [step, setStep] = useState(0);
  return (
    <div className="flex flex-col gap-5">
      <h1 className="pb-5">Horizontal Stepper</h1>
      <Stepper
        step={step}
        totalSteps={5}
        width={40}
        variant="progress"
        orientation="horizontal"
      />
      <div>
        <button onClick={() => setStep(step - 1)}> decrease step</button>
        <button onClick={() => setStep(step + 1)}>increase step</button>
      </div>
    </div>
  );
}

export default App;
