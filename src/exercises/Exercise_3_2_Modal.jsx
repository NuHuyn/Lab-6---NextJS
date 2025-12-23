import { createPortal } from "react-dom";
import "../styles/pinkTheme.css";

export default function Exercise_3_2_Modal() {
  return (
    <div className="card">
      <h2>Exercise 3.2 – Modal</h2>
      {createPortal(
        <div className="card">
          <p>This is a Modal</p>
        </div>,
        document.body
      )}
    </div>
  );
}
