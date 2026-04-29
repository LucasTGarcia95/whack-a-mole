import { createContext, useContext, useState, useRef, useEffect } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [gameState, setGameState] = useState("welcome"); // "welcome" | "playing"
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(0);
  const [highScores, setHighScores] = useState([]);

  // Timer state
  const [timeLeft, setTimeLeft] = useState(15);
  const timerRef = useRef(null);

  // Start the game
  function startGame() {
    setScore(0);
    setMoleIndex(Math.floor(Math.random() * 9));
    setTimeLeft(15);
    setGameState("playing");

    // Clear any previous timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Start countdown
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
  }

  // Whack the mole
  function whackMole() {
    if (timeLeft === 0) return; // disable clicking when time is up

    setScore((prev) => prev + 1);

    setMoleIndex((prevIndex) => {
      let newIndex = prevIndex;
      while (newIndex === prevIndex) {
        newIndex = Math.floor(Math.random() * 9);
      }
      return newIndex;
    });
  }

  // Restart the game (back to welcome screen)
  function restartGame() {
    setHighScores((prev) => [...prev, score]);
    setGameState("welcome");

    // Stop timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  // Stop the timer when time hits 0
  useEffect(() => {
    if (timeLeft === 0) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [timeLeft]);

  return (
    <GameContext.Provider
      value={{
        gameState,
        score,
        moleIndex,
        highScores,
        timeLeft,
        startGame,
        whackMole,
        restartGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
