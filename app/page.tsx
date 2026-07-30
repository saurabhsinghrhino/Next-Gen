"use client";
import { generateTextAction } from "@/app/actions/aiAction";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [inputValue, setInputValue] = useState<string>("");
  const [output, setOutput] = useState<string>("");

  const handlePromptText = async () => {
    const response = await generateTextAction(inputValue);
    setOutput(response);
  };
  return (
    <main className="flex min-h-screen flex-col items-center justify-between py-2 px-24">
      {output && (
        <div>
          <h1 className="text-2xl font-bold mb-4">Ai Response</h1>
          <ReactMarkdown>{output}</ReactMarkdown>
        </div>
      )}

      <div className="input-area fixed bottom-0 py-2 px-24 flex items-center justify-between w-full border-gray-50 bg-black p-4">
        <input
          type="text"
          onChange={(e) => {
            e.preventDefault();
            setInputValue(e.target.value);
          }}
          placeholder="Search Here..."
          value={inputValue}
          className="border outline-none px-5 py-2.5 rounded-2xl w-[80%] "
        />
        <button
          onClick={() => {
            handlePromptText();
            setInputValue("");
            setOutput("");
          }}
          className="bg-gray-600 text-white font-bold py-2.5 px-6 w-[10%] rounded-xl hover:rounded-full hover:bg-gray-900 cursor-pointer transition-all duration-200 "
        >
          Search
        </button>
      </div>
    </main>
  );
}
