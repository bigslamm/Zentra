import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(prev => prev + step);
    }, 1000); // every 1 second

    return () => clearInterval(id); // cleanup
  }, [step]);

  return (
    <div>
      <h1>{count}</h1>

      <div>
        <label>Step: </label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
      </div>
    </div>
  );
}