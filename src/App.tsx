import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Human from "./pages/Human";
import Computer from "./pages/Computer";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/human" element={<Human />} />
      <Route path="/computer" element={<Computer />} />
    </Routes>
  );
};

export default App;
