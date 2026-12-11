"use client";

import { useState } from "react";
import Trainer from "@/components/Trainer";
import Learn from "@/components/Learn";
import Play from "@/components/Play";

export default function Home() {
  const [screen, setScreen] = useState("menu");

if (screen === "learn") {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-green-950">
      <Learn onBack={() => setScreen("menu")} />
    </main>
  );
}

if (screen === "practice") {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-green-950">
      <Trainer onBack={() => setScreen("menu")} />
    </main>
  );
}

if (screen === "play") {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-green-950">
      <Play onBack={() => setScreen("menu")} />
    </main>
  );
}

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-green-950">
      <div className="w-full max-w-md space-y-4">

        <h1 className="text-4xl font-bold text-center text-white mb-8">
          Blackjack Trainer
        </h1>

        <button
          onClick={() => setScreen("learn")}
          className="w-full p-5 bg-blue-600 text-white rounded-xl text-xl font-semibold"
        >
          📚 Aprender
        </button>

        <button
          onClick={() => setScreen("practice")}
          className="w-full p-5 bg-green-600 text-white rounded-xl text-xl font-semibold"
        >
          🎯 Practicar
        </button>

        <button
          onClick={() => setScreen("play")}
          className="w-full p-5 bg-purple-600 text-white rounded-xl text-xl font-semibold"
        >
          🎲 Jugar
        </button>

      </div>
    </main>
  );
}
