import { create } from "zustand";

type BoardState={
  board:string[];
  turn:"X"|"O";
  winner:string|null;
  gameMode:"HUMAN"|"COMPUTER";
  setGameMode:(mode:"HUMAN"|"COMPUTER")=>void;
  playMode:(id:number)=>void;
  resetGame:()=>void;
  computerMode:()=>void;
}

export const useStore = create<BoardState>((set,get)=> ({
  board:Array(9).fill(""),
  turn:"X",
  winner:null,
  gameMode:"HUMAN",

  setGameMode:(mode)=>{
    set({board:Array(9).fill(""), gameMode:mode, turn:"X",winner:null })
  },
  playMode(idx) {
    const {turn, winner, board} = get();
    if (winner || board[idx]!=="") return;

    const newBoard= [...board];
    newBoard[idx]=turn
    set({board:newBoard,turn:turn==="X"?"O":"X"})

    const win = checkWinner(newBoard);
    if(win){
      set({winner:win,board:newBoard});
    }
    
  },
  computerMode() {
    const {winner,board} = get();
    if (winner) return;

    const fiterated = board
    .map((v,i)=> v===""?i:null)
    .filter((v)=>v!==null) as number[] 

    if(fiterated.length===0) return;
    
    const random =fiterated[Math.floor(Math.random() * fiterated.length)]
    get().playMode(random)
  },
  resetGame() {
    set({
      board:Array(9).fill(""),
      turn:"X",
      winner:null
    })
  },
}))

const checkWinner = (board: string[]) => {
  const patterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of patterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }

  const allFilled = board.every((v)=> v!=="")
  if (allFilled) return "Tie"
 
  return null;
};
