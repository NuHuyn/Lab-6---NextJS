import { useCallback, useState } from "react";
import "../styles/pinkTheme.css";

export default function Exercise_2_2_UseCallback() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div className="card">
      <h2>Exercise 2.2 – useCallback</h2>
      <button onClick={handleClick}>Increment</button>
      <p>Count: {count}</p>
    </div>
  );
}
