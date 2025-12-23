import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

// Part 1
import Exercise_1_1_FetchMachine from "./exercises/Exercise_1_1_FetchMachine";
import Exercise_1_2_ShoppingCart from "./exercises/Exercise_1_2_ShoppingCart";

// Part 2
import Exercise_2_1_LaggyList from "./exercises/Exercise_2_1_LaggyList";
import Exercise_2_2_UseCallback from "./exercises/Exercise_2_2_UseCallback";
import Exercise_2_3_CodeSplitting from "./exercises/Exercise_2_3_CodeSplitting";

// Part 3
import Exercise_3_1_Tabs from "./exercises/Exercise_3_1_Tabs";
import Exercise_3_2_Modal from "./exercises/Exercise_3_2_Modal";

// Part 4
import Exercise_4_1_LoginForm from "./exercises/Exercise_4_1_LoginForm";
import Exercise_4_2_ErrorBoundary from "./exercises/Exercise_4_2_ErrorBoundary";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* PART 1 */}
        <Route path="/exercise-1-1" element={<Exercise_1_1_FetchMachine />} />
        <Route path="/exercise-1-2" element={<Exercise_1_2_ShoppingCart />} />

        {/* PART 2 */}
        <Route path="/exercise-2-1" element={<Exercise_2_1_LaggyList />} />
        <Route path="/exercise-2-2" element={<Exercise_2_2_UseCallback />} />
        <Route path="/exercise-2-3" element={<Exercise_2_3_CodeSplitting />} />

        {/* PART 3 */}
        <Route path="/exercise-3-1" element={<Exercise_3_1_Tabs />} />
        <Route path="/exercise-3-2" element={<Exercise_3_2_Modal />} />

        {/* PART 4 */}
        <Route path="/exercise-4-1" element={<Exercise_4_1_LoginForm />} />
        <Route path="/exercise-4-2" element={<Exercise_4_2_ErrorBoundary />} />

      </Routes>
    </BrowserRouter>
  );
}
