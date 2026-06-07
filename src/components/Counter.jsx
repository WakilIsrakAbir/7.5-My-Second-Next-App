"use client";
import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);
    console.log("Counter Value in counter component", count);
    return (
      <div>
        <h1 className="text-4xl font-bold">Counter: {count}</h1>

        <button onClick={() => setCount(count + 1)}className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">Increment</button>
      </div>
    );
};

export default Counter;