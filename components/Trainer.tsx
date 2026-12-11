"use client";

import { useState } from "react";
import {
  strategyHard,
  strategySoft,
  strategyPairs,
} from "@/data/strategy";

interface TrainerProps {
  onBack: () => void;
}

export default function Trainer({ onBack }: TrainerProps) {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const [mode, setMode] = useState("hard");
  const strategyAll = [
    ...strategyHard,
    ...strategySoft,
    ...strategyPairs,
  ];

  const strategy =
    mode === "hard"
      ? strategyHard
      : mode === "soft"
      ? strategySoft
      : mode === "pairs"
      ? strategyPairs
      : strategyAll;

  const hand = strategy[index] ?? strategy[0];

  const checkAnswer = (answer: string) => {
    if (answer === hand.correctAction) {
      setCorrect((v) => v + 1);
      setFeedback("✅ Correcto");
    } else {
      setWrong((v) => v + 1);
      setFeedback(
        `❌ Incorrecto. Es ${hand.correctAction}`
      );
    }
  
    setTimeout(() => {
        setIndex(
            Math.floor(Math.random() * strategy.length)
        );
      setFeedback("");
    }, 1200);
  };

  const total = correct + wrong;
  const accuracy =
  total === 0
    ? 0
    : Math.round((correct / total) * 100);

  

  return (
    
    <div className="max-w-md text-center">
      <h1 className="text-4xl font-bold mb-8 text-white">
        Blackjack Trainer
      </h1>

      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-gray-700 text-white rounded-lg"
      >
        ← Menú
      </button>

      <div className="mb-6 flex justify-center gap-2">

      <button
        onClick={() => {
          setMode("all");
          setIndex(0);
          setCorrect(0);
          setWrong(0);
          setFeedback("");
        }}
        className={`px-4 py-2 rounded-lg font-medium transition ${
          mode === "all"
            ? "bg-gray-700 text-white"
            : "bg-amber-50 text-gray-700 hover:bg-gray-300"
        }`}
      >
        All
      </button>

      <button
        onClick={() => {
          setMode("hard");
          setIndex(0);
          setCorrect(0);
          setWrong(0);
          setFeedback("");
        }}
        className={`px-4 py-2 rounded-lg font-medium transition ${
          mode === "hard"
            ? "bg-gray-700 text-white"
            : "bg-amber-50 text-gray-700 hover:bg-gray-300"
        }`}
      >
        Hard
      </button>

      <button
        onClick={() => {
          setMode("soft");
          setIndex(0);
          setCorrect(0);
          setWrong(0);
          setFeedback("");
        }}
        className={`px-4 py-2 rounded-lg font-medium transition ${
          mode === "soft"
            ? "bg-gray-700 text-white"
            : "bg-amber-50 text-gray-700 hover:bg-gray-300"
        }`}
      >
        Soft
      </button>

      <button
        onClick={() => {
          setMode("pairs");
          setIndex(0);
          setCorrect(0);
          setWrong(0);
          setFeedback("");
        }}
        className={`px-4 py-2 rounded-lg font-medium transition ${
          mode === "pairs"
            ? "bg-gray-700 text-white"
            : "bg-amber-50 text-gray-700 hover:bg-gray-300"
        }`}
      >
        Pairs
      </button>
    </div>

      <div className="mb-6 text-white">
        <p>Aciertos: {correct}</p>
        <p>Fallos: {wrong}</p>
        <p>Precisión: {accuracy}%</p>
        </div>

      <div className="bg-amber-50 border border-gray-300 rounded-2xl p-6 shadow-2xl">
        <p className="text-xl mb-2">
          Dealer: {hand.dealer}
        </p>

        <p className="text-2xl font-semibold mb-6">
          Tu mano: {hand.player}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => checkAnswer("hit")}
            className="bg-green-500 text-white p-3 rounded-lg"
          >
            Hit
          </button>

          <button
            onClick={() => checkAnswer("stand")}
            className="bg-red-500 text-white p-3 rounded-lg"
          >
            Stand
          </button>

          <button
            onClick={() => checkAnswer("double")}
            className="bg-purple-500 text-white p-3 rounded-lg"
          >
            Double
          </button>

          <button
            onClick={() => checkAnswer("split")}
            className="bg-yellow-500 text-white p-3 rounded-lg"
          >
            Split
          </button>
        </div>

        {feedback && (
          <div className="mt-6 text-lg font-bold">
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
}

