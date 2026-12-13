import { useState } from "react";

interface LearnProps {
  onBack: () => void;
}

export default function Learn({ onBack }: LearnProps) {

    const [section, setSection] = useState("menu");
    console.log(section);



    if (section === "hard") {
  return (
    <div className="max-w-xl text-center text-white">

      <button
        onClick={() => setSection("menu")}
        className="mb-6 px-4 py-2 bg-gray-700 rounded-lg"
      >
        ← Volver
      </button>

      <h1 className="text-3xl font-bold mb-6">
        📚 Hard Hands
      </h1>

      <div className="space-y-4">

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            8 o menos es fácil
          </h2>
          <p className="text-green-700 font-medium">
            ✅ Siempre Hit
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            El 9 es una oportunidad
          </h2>
          <p className="text-purple-700">
            ❗❗ Doblar vs 3-6
          </p>
          <p className="text-green-700">
            ✅ Hit vs resto
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Un 10 es un ganador, pero cuidado
          </h2>
          <p className="text-purple-700">
            ❗❗ Doblar vs 2-9
          </p>
          <p className="text-green-700">
            ✅ Hit vs 10-A
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Con el 11 siempre!
          </h2>
          <p className="text-purple-700 font-medium">
            ❗❗ Siempre Doblar
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            El 12 es tricky, pero no imposible
          </h2>
          <p className="text-red-700">
            🖐 Stand vs 4-6
          </p>
          <p className="text-green-700">
            ✅ Hit vs resto
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Entre 13 y 16 esta la clave
          </h2>
          <p className="text-red-700">
            🖐 Stand vs 2-6
          </p>
          <p className="text-green-700">
            ✅ Hit vs 7-A
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            17 o más es un ganador
          </h2>
          <p className="text-red-700 font-medium">
            🖐 Siempre Stand
          </p>
        </div>

      </div>

    </div>
  );
}


    if (section === "soft") {
  return (
    <div className="max-w-xl text-center text-white">

      <button
        onClick={() => setSection("menu")}
        className="mb-6 px-4 py-2 bg-gray-700 rounded-lg"
      >
        ← Volver
      </button>

      <h1 className="text-3xl font-bold mb-6">
        📚 Soft Hands
      </h1>

      <div className="space-y-4">

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            A,2 hasta A,6
          </h2>
          <p className="text-purple-700">
            ❗❗ Doblar vs 4-6
          </p>
          <p className="text-green-700">
            ✅  Hit el resto
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            A,7 tres alternativas
          </h2>
          <p className="text-purple-700">
            ❗❗ Entre 3-6 Doblar 
          </p>
            <p className="text-red-700">
            🖐 Stand vs 2, 7 y 8
          </p>
          <p className="text-green-700">
            ✅  9, 10 y A hit
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            A,8 y A,9 son ganadoras
          </h2>
          <p className="text-red-700">
            🖐 Siempre Stand
          </p>
        </div>

      </div>

    </div>
  );
}

if (section === "pairs") {
  return (
    <div className="max-w-xl text-center text-white">

      <button
        onClick={() => setSection("menu")}
        className="mb-6 px-4 py-2 bg-gray-700 rounded-lg"
      >
        ← Volver
      </button>

      <h1 className="text-3xl font-bold mb-6">
        📚 Pairs
      </h1>

      <div className="space-y-4">

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 2 y 3
          </h2>
          <p className="text-yellow-500 font-medium">
            ✂️ Split entre 4 y 7
          </p>
          <p className="text-green-700">
            ✅ El resto hit
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 4, es un hard 8.
          </h2>
          <p className="text-green-700 font-medium">
            ✅ Siempre hit
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 5, es un hard 10
          </h2>
          <p className="text-purple-700">
            ❗❗ Doblar vs 2-9
          </p>
          <p className="text-green-700">
            ✅ Hit vs 10-A
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 6 o 7
          </h2>
          <p className="text-yellow-500 font-medium">
            ✂️ Split vs 2-6
          </p>
          <p className="text-green-700">
            ✅ Hit vs 7-A
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 8 o A
          </h2>
          <p className="text-yellow-500">
            ✂️ Siempre split
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 9, el mas raro
          </h2>
          <p className="text-red-700">
            🖐 Stand vs 7, 10 y A
          </p>
          <p className="text-yellow-500">
            ✂️ Split el resto.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-xl text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Par de 10 es ganador
          </h2>
          <p className="text-red-700">
            🖐 Siempre Stand
          </p>
        </div>

      </div>

    </div>
  );
}

  return (
    <div className="max-w-md text-center">

      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-gray-700 text-white rounded-lg"
      >
        ← Menú
      </button>

      <h1 className="text-3xl font-bold text-white mb-6">
        📚 Aprender
      </h1>

      <div className="space-y-4">

        <button
        onClick={() => setSection("hard")}
        className="w-full p-5 bg-blue-600 text-white rounded-xl text-xl font-semibold"
        >
        Hard Hands
        </button>

        <button
        onClick={() => setSection("soft")}
        className="w-full p-5 bg-green-600 text-white rounded-xl text-xl font-semibold"
        >
        Soft Hands
        </button>

        <button
        onClick={() => setSection("pairs")}
        className="w-full p-5 bg-purple-600 text-white rounded-xl text-xl font-semibold"
        >
        Pairs
        </button>

      </div>

    </div>
  );
}