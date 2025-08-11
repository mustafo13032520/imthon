import React, { useState, useEffect } from "react";

export default function App() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [frogPos, setFrogPos] = useState({ x: 100, y: 100 });

  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setGameOver(true);
    }
  }, [time]);

  useEffect(() => {
    if (!gameOver) {
      const moveFrog = setInterval(() => {
        setFrogPos({
          x: Math.random() * (window.innerWidth - 80),
          y: Math.random() * (window.innerHeight - 180),
        });
      }, 1000);
      return () => clearInterval(moveFrog);
    }
  }, [gameOver]);

  const clickFrog = () => {
    setScore((s) => s + 1);
  };

  const restartGame = () => {
    setScore(0);
    setTime(30);
    setGameOver(false);
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-lg font-bold flex gap-6">
        <span>Ball: {score}</span>
        <span>Vaqt: {time}s</span>
      </div>

      {!gameOver && (
        <div
  onClick={clickFrog}
  className="absolute text-4xl cursor-pointer select-none"
  style={{
    left: `${frogPos.x}px`,
    top: `${frogPos.y}px`,
    transition: "left 0.3s, top 0.3s",
  }}
>
  🐸
</div>

      )}

      {gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center w-72">
            <h2 className="text-xl font-bold mb-2">O'yin tugadi!</h2>
            <p className="mb-4">Siz {score} ta ball oldingiz!</p>
            <button
              onClick={restartGame}
              className="bg-red-400 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Qayta boshlash
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
