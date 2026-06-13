import { useState } from "react";

export default function Selector({ min = 1, max = 99, onChange }) {
  const [qty, setQty] = useState(min);

  const decrease = () => {
    setQty((prev) => {
      const newVal = Math.max(min, prev - 1);
      onChange?.(newVal);
      return newVal;
    });
  };

  const increase = () => {
    setQty((prev) => {
      const newVal = Math.min(max, prev + 1);
      onChange?.(newVal);
      return newVal;
    });
  };

  return (
    <div className="quantity-wrapper">
      <p className="label">Quantity</p>

      <div className="quantity-box">
        <button onClick={decrease} className="btn">
          −
        </button>

        <span className="value">{qty}</span>

        <button onClick={increase} className="btn">
          +
        </button>
      </div>
    </div>
  );
}
