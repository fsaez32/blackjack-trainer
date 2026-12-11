interface PlayProps {
  onBack: () => void;
}

export default function Play({ onBack }: PlayProps) {
  return (
    <div className="max-w-md text-center">

      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-gray-700 text-white rounded-lg"
      >
        ← Menú
      </button>

      <h1 className="text-3xl font-bold text-white mb-6">
        🎲 Jugar
      </h1>

      <div className="bg-white rounded-2xl p-6 shadow-xl">

        <p className="text-lg font-semibold mb-4">
          Próximamente
        </p>

        <p className="text-gray-600">
          Aquí podrás jugar manos completas contra el dealer y aplicar la estrategia básica en situaciones reales.
        </p>

      </div>

    </div>
  );
}