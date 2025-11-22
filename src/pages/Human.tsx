import Board from "../components/Board";
import { useStore } from "../store/TicTacToeStore";

const Human = () => {
  const { turn, winner, resetGame } = useStore();

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">Human vs Human</h1>

      <Board />

      <h2 className="text-2xl mt-4 font-semibold">
        {winner ? `Winner: ${winner}` : `Next Turn: ${turn}`}
      </h2>

      <button
        className="mt-6 px-8 py-4 bg-black text-white rounded hover:bg-gray-800 transition"
        onClick={resetGame}
      >
        Reset
      </button>
    </div>
  );
};

export default Human;
