import { ErrorBoundary } from "react-error-boundary";
import "../styles/pinkTheme.css";

function Bomb() {
  throw new Error("Boom!");
}

export default function Exercise_4_2_ErrorBoundary() {
  return (
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Bomb />
    </ErrorBoundary>
  );
}
