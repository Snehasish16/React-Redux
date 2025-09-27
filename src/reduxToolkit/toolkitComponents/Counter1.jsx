import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, update } from "../slices/CounterSlice";

function Counter1() {
  const countVal = useSelector((store) => store.count);
  const dispatch = useDispatch();
  const [num, setNum] = useState("");
  function handleUpdate() {
    dispatch(update(Number(num)));
    setNum("");
  }
  return (
    <>
      <h1>Counter Component</h1>
      <h1>Count: {countVal}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>fgh
      <br />
      <input
        type="number"
        onChange={(e) => setNum(e.target.value)}
        value={num}
      />
      <button onClick={handleUpdate}>Update Value</button>
    </>
  );
}

export default Counter1;
