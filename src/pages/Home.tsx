import { useNavigate } from "react-router-dom";
import { useStore } from "../store/TicTacToeStore";

const Home = () => {
  const navigate = useNavigate();
  const { setGameMode } = useStore();

  return (
    <div className="flex flex-col items-center gap-8 mt-10">
      <h1 className="text-5xl font-bold">Tic Tac Toe</h1>

      <div className="flex gap-6 mt-6">
        <div
          className="p-6 bg-white rounded-lg shadow-lg cursor-pointer w-56 text-center hover:scale-105 transition"
          onClick={() => {
            setGameMode("HUMAN");
            navigate("/human");
          }}
        >
          <h2 className="text-2xl font-bold">Human vs Human</h2>
        </div>

        <div
          className="p-6 bg-white rounded-lg shadow-lg cursor-pointer w-56 text-center hover:scale-105 transition"
          onClick={()=>{
            setGameMode("COMPUTER");
            navigate('/computer')
          }}
        >
          <h2 className="text-2xl font-bold">Human vs Computer</h2>
        </div>
      </div>
    </div>
  );
};

export default Home;
