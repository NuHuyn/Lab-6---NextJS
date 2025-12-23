import { lazy, Suspense } from "react";
import "../styles/pinkTheme.css";

const AdminPanel = lazy(() =>
  import("./Exercise_2_3_AdminPanel")
);

export default function Exercise_2_3_CodeSplitting() {
  return (
    <div className="card">
      <h2>Exercise 2.3 – Code Splitting</h2>

      <Suspense fallback={<p>Loading Admin Panel...</p>}>
        <AdminPanel />
      </Suspense>
    </div>
  );
}
