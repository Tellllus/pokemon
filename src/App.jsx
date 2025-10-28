import React from "react";
import { Route, Routes } from "react-router-dom";
import Pokedex from "./pages/pokedex";
import Pokemon from "./pages/pokemon";

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route path={"/"} element={<Pokedex />} />
        <Route path={"/:pokemon"} element={<Pokemon />} />
      </Routes>
    </div>
  );
};

export default App;