import { useGame } from "./GameContext";
import Holes from "./Holes";

export default function GameScreen() {
  const { score, restartGame, timeLeft } = useGame();

  const isGameOver = timeLeft === 0;

  return (
    <div className="game-screen">
      <header className="game-header">
        <h2>Score: {score}</h2>
        <h2>Time Left: {timeLeft}</h2>

        <button onClick={restartGame} className="restart-button">
          Restart
        </button>
      </header>

      {/* Game Over message */}
      {isGameOver && (
        <div className="game-over">
          <h1>Game Over!</h1>
          <p>Your final score: {score}</p>
          <p>Press Restart to play again.</p>
        </div>
      )}

      {/* Only show holes while the game is active */}
      {!isGameOver && <Holes />}
    </div>
  );
}
