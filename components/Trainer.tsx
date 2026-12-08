"use client";

import { useState } from "react";
import { strategy } from "@/data/strategy";

export default function Trainer() {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const hand = strategy[index];

  const checkAnswer = (answer: string) => {
    if (answer === hand.correctAction) {
      setCorrect((v) => v + 1);
      setFeedback("✅ Correcto");
    } else {
      setWrong((v) => v + 1);
      setFeedback(
        `❌ Incorrecto. La respuesta correcta era ${hand.correctAction}`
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
      <h1 className="text-4xl font-bold mb-8">
        Blackjack Trainer
      </h1>

      <div className="mb-6">
        <p>Aciertos: {correct}</p>
        <p>Fallos: {wrong}</p>
        <p>Precisión: {accuracy}%</p>
        </div>

      <div className="bg-gray-100 rounded-xl p-6">
        <p className="text-xl mb-2">
          Dealer: {hand.dealer}
        </p>

        <p className="text-2xl font-semibold mb-6">
          Tu mano: {hand.player}
        </p>

        <button
            onClick={() => {
            console.log("BOTON PULSADO");
            alert("Hola");
            }}
            className="bg-red-500 text-white p-3 rounded-lg"
            >
            Test iPhone
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => checkAnswer("hit")}
            className="bg-blue-500 text-white p-3 rounded-lg"
          >
            Pedir
          </button>

          <button
            onClick={() => checkAnswer("stand")}
            className="bg-green-500 text-white p-3 rounded-lg"
          >
            Plantarse
          </button>

          <button
            onClick={() => checkAnswer("double")}
            className="bg-orange-500 text-white p-3 rounded-lg"
          >
            Doblar
          </button>

          <button
            onClick={() => checkAnswer("split")}
            className="bg-purple-500 text-white p-3 rounded-lg"
          >
            Separar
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

