"use client";

//Next
import { useState } from "react";

//Mathjs
import { evaluate } from "mathjs";

//Data
import arraySymbol from "@/data/arraySymbol";

const Calculator = () => {
  function calculatorInput(symbol: string) {
    if (symbol === "x") symbol = "*";

    if (stringValue === "0") {
      setStringValue(symbol);
    } else {
      setStringValue(stringValue + symbol);
    }
  }

  function deleteNumber() {
    if (stringValue === "0") {
      return;
    }

    if (stringValue.length === 1) {
      setStringValue("0");
    } else {
      setStringValue((prev) => prev.slice(0, -1));
    }
  }

  function resetInput() {
    setStringValue("0");
  }

  function resultadoInput() {
    try {
      const result = evaluate(stringValue).toFixed(2);
      console.log(result);
      setStringValue(String(result));
    } catch {
      alert("Expressão inválida");
      setStringValue("0");
    }
  }

  const [stringValue, setStringValue] = useState<string>("0");

  return (
    <div className="border-2 border-black w-10 h-8/10 min-w-100 bg-[#3B4664] px-6 pt-10">
      <div className="text-white text-3xl font-semibold pb-10">calc</div>
      <input
        type="text"
        disabled
        className="w-full bg-[#181F32] rounded-md h-22 text-4xl text-white text-right pr-2"
        value={stringValue}
      />
      <div className="grid grid-cols-4 gap-3 p-4 bg-[#252D44] mt-6">
        {arraySymbol.map((item) => (
          <button
            key={item}
            className={`flex items-center justify-center border-b-2 text-3xl font-semibold w-full h-20 cursor-pointer ${
              item === "DEL"
                ? "bg-[#647299] text-white border-[#414F76]"
                : "bg-[#EAE3D9] text-[#424857] border-[#928A8A]"
            }`}
            onClick={
              item === "DEL" ? deleteNumber : () => calculatorInput(item)
            }
          >
            {item}
          </button>
        ))}
        <button
          className="flex items-center col-span-2 justify-center bg-[#647299] border-b-2 border-[#414E71] text-3xl font-semibold text-white w-full h-20 cursor-pointer"
          onClick={() => resetInput()}
        >
          RESET
        </button>
        <button
          className="flex items-center col-span-2 justify-center bg-[#D13F30] border-b-2 border-[#7A2B27] text-3xl font-semibold text-white w-full h-20 cursor-pointer"
          onClick={() => resultadoInput()}
        >
          =
        </button>
      </div>
    </div>
  );
};

export default Calculator;
