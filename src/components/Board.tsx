import Box from "./Box";
import { useStore } from "../store/TicTacToeStore";

const Board= () => {
  const { board, playMode } = useStore();

  return (
    <div className="grid grid-cols-3 gap-2 mt-6">
      {board.map((value, index) => {
        return (
          <Box key={index} value={value} onClick={() => playMode(index)} />
        );
      })}
    </div>
  );
};

export default Board;
