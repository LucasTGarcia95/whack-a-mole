import { useGame } from "./GameContext";
import Hole from "./Hole";

export default function Holes() {
  const { moleIndex } = useGame();

  // Create an array of 9 holes
  const holes = Array.from({ length: 9 });

  return (
    <div className="holes-grid">
      {holes.map((_, index) => (
        <Hole key={index} index={index} hasMole={index === moleIndex} />
      ))}
    </div>
  );
}
