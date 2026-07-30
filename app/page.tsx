"use client";
import { generateTextAction } from "@/app/actions/aiAction";
import { useState } from "react";
export default function Home() {
  const [inputValue, setInputValue] = useState<string>("");
  const handlePromptText = async () => {
    const response = await generateTextAction(inputValue);
    console.log(response);
  };
  return (
    <main className="flex min-h-screen flex-col items-center justify-between py-2 px-24">
      <div className="input-area fixed bottom-6 py-2 px-24 flex items-center justify-between w-full border-gray-50">
        <input
          type="text"
          onChange={(e) => {
            e.preventDefault();
            setInputValue(e.target.value);
          }}
          placeholder="Search Here..."
          value={inputValue}
          className="border outline-none px-5 py-2.5 rounded-2xl w-[80%]"
        />
        <button
          onClick={() => {
            handlePromptText();
          }}
          className="bg-gray-600 text-white font-bold py-2.5 px-6 w-[10%] rounded-xl hover:rounded-full hover:bg-gray-900 cursor-pointer transition-all duration-200 "
        >
          Search
        </button>
      </div>
    </main>
  );
}
