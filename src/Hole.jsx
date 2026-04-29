import { useGame } from "./GameContext";

export default function Hole({ hasMole }) {
  const { whackMole } = useGame();

  return (
    <div className="hole">
      {hasMole && <div className="mole" onClick={whackMole}></div>}
    </div>
  );
}
