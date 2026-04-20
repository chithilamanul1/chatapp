"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SECRET_CODE_1, SECRET_CODE_2 } from "@/lib/constants";

interface CalculatorProps {
  onUnlock: (adminType: 1 | 2) => void;
}

export default function Calculator({ onUnlock }: CalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [isError, setIsError] = useState(false);

  // Logic to handle button clicks
  const handleButtonClick = (value: string) => {
    setIsError(false);

    if (value === "C") {
      setDisplay("0");
      setExpression("");
      return;
    }

    if (value === "=") {
      // Check for secret sequences before evaluating
      if (expression === SECRET_CODE_1) {
        onUnlock(1);
        return;
      }
      if (expression === SECRET_CODE_2) {
        onUnlock(2);
        return;
      }

      try {
        // Use a safe evaluation or a simple math parser
        // For simplicity in this stealth vault, we use a basic eval-like logic
        // but it's better to use a math library for production
        const result = eval(expression.replace(/×/g, "*").replace(/÷/g, "/"));
        const resultStr = String(result);
        setDisplay(resultStr);
        setExpression(resultStr);
      } catch (err) {
        setDisplay("Error");
        setIsError(true);
      }
      return;
    }

    // Append to expression
    const newExpression = expression === "0" || isError ? value : expression + value;
    setExpression(newExpression);

    // Update display (simple logic: show the current number or full expression)
    if (["+", "-", "×", "÷"].includes(value)) {
      setDisplay(value);
    } else {
      const parts = newExpression.split(/[+\-×÷]/);
      setDisplay(parts[parts.length - 1] || "0");
    }
  };

  const buttons = [
    ["C", "±", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 p-4 font-sans select-none">
      <div className="w-full max-w-xs space-y-4">
        {/* Display */}
        <div className="h-32 flex flex-col justify-end items-end p-4 text-right bg-transparent">
          <div className="text-zinc-500 text-sm overflow-hidden whitespace-nowrap mb-1">
            {expression}
          </div>
          <motion.div 
            key={display}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-6xl font-light text-white overflow-hidden`}
          >
            {display}
          </motion.div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.flat().map((btn) => (
            <button
              key={btn}
              onClick={() => handleButtonClick(btn)}
              className={`
                flex items-center justify-center h-16 rounded-full text-2xl transition-all active:scale-95
                ${btn === "0" ? "col-span-2" : ""}
                ${["÷", "×", "-", "+", "="].includes(btn) 
                  ? "bg-orange-500 text-white hover:bg-orange-400" 
                  : ["C", "±", "%"].includes(btn)
                    ? "bg-zinc-400 text-black hover:bg-zinc-300"
                    : "bg-zinc-800 text-white hover:bg-zinc-700"
                }
              `}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
