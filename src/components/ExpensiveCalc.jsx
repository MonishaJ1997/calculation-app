import React, { useState, useMemo } from "react";

// ⚙️ Expensive calculation function (e.g., factorial or sum)
const expensiveCalculation = (num) => {
  console.log("🧮 Running expensive calculation...");

  let result = 0;
  for (let i = 0; i <= num * 1000000; i++) {
    result += i % 10;
  }

  return result;
};

const ExpensiveCalc = () => {
  const [number, setNumber] = useState(1);
  const [theme, setTheme] = useState("light");

  // 🧠 useMemo — only recalculate when "number" changes
  const calculation = useMemo(() => expensiveCalculation(number), [number]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-all duration-500 ${
        theme === "light" ? "bg-gray-100 text-gray-900" : "bg-gray-900 text-white"
      }`}
    >
      <div className="p-8 rounded-lg shadow-lg bg-white/10 backdrop-blur-md border border-gray-300 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6 text-blue-600">
          ⚙️ Expensive Calculation App
        </h1>

        <div className="mb-4">
          <label className="block font-medium mb-2">Enter a Number:</label>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-md p-2 text-center focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <p className="text-lg font-semibold mt-4">
          Result: <span className="text-green-600">{calculation}</span>
        </p>

        <button
          onClick={toggleTheme}
          className="mt-6 bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition"
        >
          Toggle {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </div>
  );
};

export default ExpensiveCalc;
