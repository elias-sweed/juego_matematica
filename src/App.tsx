import { useGameState } from './hooks/useGameState';
import { HomePage } from './pages/HomePage';
import { LevelSelectPage } from './pages/LevelSelectPage';
import { GamePage } from './pages/GamePage';
import { ResultsPage } from './pages/ResultsPage';
import './App.css';

function App() {
  const {
    screen,
    progress,
    session,
    currentQuestion,
    feedback,
    goToHome,
    goToLevels,
    startLevel,
    startFirstLevel,
    selectAnswer,
    nextQuestion,
    getMedal,
    getStarCount,
  } = useGameState();

  return (
    <div className="app">
      {screen === 'home' && (
        <HomePage onStart={startFirstLevel} onLevels={goToLevels} />
      )}

      {screen === 'levels' && (
        <LevelSelectPage
          progress={progress}
          onSelectLevel={startLevel}
          onBack={goToHome}
        />
      )}

      {screen === 'game' && session && currentQuestion && (
        <GamePage
          session={session}
          question={currentQuestion}
          feedback={feedback}
          onSelectAnswer={selectAnswer}
          onNext={nextQuestion}
          onQuit={goToLevels}
        />
      )}

      {/* Fallback si algo falla — nunca pantalla en blanco */}
      {screen === 'game' && session && !currentQuestion && (
        <div className="page error-page">
          <p>😅 Algo salió mal</p>
          <button type="button" className="btn btn--primary" onClick={goToHome}>
            Volver al inicio
          </button>
        </div>
      )}

      {screen === 'results' && session && (
        <ResultsPage
          session={session}
          getMedal={getMedal}
          getStarCount={getStarCount}
          onPlayAgain={() => startLevel(session.level)}
          onLevels={goToLevels}
          onHome={goToHome}
        />
      )}
    </div>
  );
}

export default App;
