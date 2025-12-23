import { useDispatch, useSelector } from "react-redux";
import { addItem, clearCart } from "../app/store";
import "../styles/pinkTheme.css";

export default function Exercise_1_2_ShoppingCart() {
  const dispatch = useDispatch();
  const total = useSelector(state => state.cart.totalAmount);

  return (
    <div className="card">
      <h2>Exercise 1.2 – Shopping Cart</h2>

      <button onClick={() => dispatch(addItem(10))}>Add Item ($10)</button>
      <button onClick={() => dispatch(clearCart())}>Clear Cart</button>

      <p>Total: ${total}</p>
    </div>
  );
}
