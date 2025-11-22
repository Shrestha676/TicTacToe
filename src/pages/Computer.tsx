import Board from "../components/Board";
import { useStore } from "../store/TicTacToeStore";
import { useEffect } from "react";

const Computer = () => {
  const { turn, winner, computerMode, resetGame } = useStore();

  useEffect(() => {
    if (!winner && turn === "O") {
      const t =setTimeout(() => computerMode(), 4000);
      return ()=>clearTimeout(t)
    }
  }, [turn, winner, computerMode]);

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">Human vs Computer</h1>

      <Board />

      <h2 className="text-2xl mt-4 font-semibold">
        {winner
          ? `Winner: ${winner}`
          : turn === "X"? "Your Turn (X)": "Computer Turn (O)"}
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

export default Computer;
