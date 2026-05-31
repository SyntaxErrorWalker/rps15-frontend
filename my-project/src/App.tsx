import Header from "./assets/Components/Header";
import Footer from "./assets/Components/Footer";
import GamePage from "./assets/Components/GamePage";
import BattlePage from "./assets/Components/BattlePage";
import { NavLink, Route, Routes } from "react-router";
import { useEffect, useState } from "react";

function App() {
  return (
    <>
      <Header />
      <main className="flex flex-1 justify-center bg-black">
        <Routes>
          <Route path="/game" element={<GamePage />} />
          <Route path="/battle" element={<BattlePage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
