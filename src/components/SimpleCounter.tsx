"use client";

import {
  useAppDispatch,
  useAppSelector,
} from "@/lib/redux/reduxHooks/useAppDispatch";
import { increment, decrement } from "@/lib/redux/slices/counterSlice";

export default function SimpleCounter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 className="bg-primary">Redux Toolkit Counter</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())} style={{ margin: "10px" }}>
        Increment
      </button>
      <button onClick={() => dispatch(decrement())} style={{ margin: "10px" }}>
        Decrement
      </button>
    </div>
  );
}
