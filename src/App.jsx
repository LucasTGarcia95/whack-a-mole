import { useGame } from "./GameContext";
import WelcomeScreen from "./WelcomeScreen";
import GameScreen from "./GameScreen";

export default function App() {
  const { gameState } = useGame();

  return (
    <>
      {gameState === "welcome" && <WelcomeScreen />}
      {gameState === "playing" && <GameScreen />}
    </>
  );
}
