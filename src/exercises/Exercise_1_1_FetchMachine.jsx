import { useReducer, useEffect } from "react";
import "../styles/pinkTheme.css";

const initialState = {
  status: "idle",
  data: null,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "FETCH_INIT":
      if (state.status !== "idle") return state;
      return { status: "loading", data: null, error: null };

    case "FETCH_SUCCESS":
      if (state.status !== "loading") return state;
      return { status: "resolved", data: action.payload, error: null };

    case "FETCH_FAILURE":
      if (state.status !== "loading") return state;
      return { status: "rejected", data: null, error: action.error };

    default:
      return state;
  }
}

export default function Exercise_1_1_FetchMachine() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "FETCH_INIT" });

    setTimeout(() => {
      dispatch({
        type: "FETCH_SUCCESS",
        payload: { name: "Huynh Tran Ai Nu" },
      });
    }, 1000);
  }, []);

  return (
    <div className="card">
      <h2>Exercise 1.1 – Fetch Machine</h2>
      {state.status === "loading" && <p>Loading...</p>}
      {state.status === "resolved" && <p>Hello {state.data.name}</p>}
      {state.status === "rejected" && <p>Error!</p>}
    </div>
  );
}
