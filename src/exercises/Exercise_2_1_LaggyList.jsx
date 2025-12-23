import { useMemo, useState } from "react";
import "../styles/pinkTheme.css";

export default function Exercise_2_1_LaggyList() {
  const [theme, setTheme] = useState("light");

  const items = useMemo(() => {
    console.log("Sorting items...");
    return Array.from({ length: 10000 }, (_, i) => i);
  }, []);

  return (
    <div className={`card ${theme}`}>
      <h2>Exercise 2.1 – Laggy List</h2>

      <button
        onClick={() =>
          setTheme(t => (t === "light" ? "dark" : "light"))
        }
      >
        Toggle Theme
      </button>

      <p>Current Theme: {theme}</p>

      <div style={{ maxHeight: "200px", overflow: "auto" }}>
        {items.slice(0, 50).map(i => (
          <div key={i}>{i}</div>
        ))}
      </div>
    </div>
  );
}
