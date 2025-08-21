import React from "react";
import Background from "./components/Background";
import Foreground from "./components/Foreground";

function App() {
  return (
    <div className="bg-zinc-800 h-screen w-full relative">
      <Background />
      <Foreground />
    </div>
  );
}

export default App;
