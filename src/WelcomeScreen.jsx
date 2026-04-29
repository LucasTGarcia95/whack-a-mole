import { useGame } from "./GameContext";

export default function WelcomeScreen() {
  const { startGame, highScores } = useGame();

  return (
    <div className="welcome-screen">
      <h1>Whack‑a‑Mole!</h1>

      <p>
        Click the mole as fast as you can. Each whack earns 1 point. Press Play
        to begin!
      </p>

      {highScores.length > 0 && (
        <div className="high-scores">
          <h3>High Scores</h3>
          <ul>
            {highScores.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <button onClick={startGame} className="play-button">
        Play
      </button>
    </div>
  );
}
