import { Link } from "react-router-dom";
import "../styles/pinkTheme.css";

export default function Home() {
  return (
    <div className="card">
      <h1>🌸 Lab 5 – React Advanced</h1>

      <h3>Part 1 – State</h3>
      <Link className="link" to="/exercise-1-1">Exercise 1.1 – Fetch Machine</Link>
      <Link className="link" to="/exercise-1-2">Exercise 1.2 – Shopping Cart</Link>

      <h3>Part 2 – Performance</h3>
      <Link className="link" to="/exercise-2-1">Exercise 2.1 – Laggy List</Link>
      <Link className="link" to="/exercise-2-2">Exercise 2.2 – useCallback</Link>
      <Link className="link" to="/exercise-2-3">Exercise 2.3 – Code Splitting</Link>

      <h3>Part 3 – Patterns</h3>
      <Link className="link" to="/exercise-3-1">Exercise 3.1 – Tabs</Link>
      <Link className="link" to="/exercise-3-2">Exercise 3.2 – Modal</Link>

      <h3>Part 4 – Testing</h3>
      <Link className="link" to="/exercise-4-1">Exercise 4.1 – Login Form</Link>
      <Link className="link" to="/exercise-4-2">Exercise 4.2 – Error Boundary</Link>
    </div>
  );
}
