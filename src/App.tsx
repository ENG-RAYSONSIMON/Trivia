import LeaderboardPage from "./pages/LeaderboardPage";
import LobbyPage from "./pages/LobbyPage";
import QuestionPage from "./pages/QuestionPage";
import ResultPage from "./pages/ResultPage";
import { useGameStore } from "./store/gameStore";

function App() {
  const phase = useGameStore((state) => state.phase);

  if (phase === "lobby") {
    return <LobbyPage />;
  }

  if (phase === "question") {
    return <QuestionPage />;
  }

  if (phase === "result") {
    return <ResultPage />;
  }

  if (phase === "leaderboard") {
    return <LeaderboardPage />;
  }

  return null;
}

export default App;