import { useStore } from "../store/TicTacToeStore";

type Props={
  value:string;
  onClick:()=> void;
}

const Box=({value,onClick}:Props) => {
  const{turn,gameMode}= useStore();
  const isDisabled= gameMode==="COMPUTER" && turn==="O";
  return (
    <button
      className={`${isDisabled?"cursor-not-allowed":" cursor-pointer"} w-20 h-20 text-4xl font-bold bg-gray-200 flex items-center justify-center rounded hover:bg-gray-300 transition`}
      onClick={onClick}
      disabled={isDisabled}
    >
      {value}
    </button>
  );
};

export default Box;
