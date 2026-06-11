import { Character } from '../components/Character';
import { Button } from '../components/Button';

interface HomePageProps {
  onStart: () => void;
  onLevels: () => void;
}

export function HomePage({ onStart, onLevels }: HomePageProps) {
  return (
    <div className="page home-page">
      <header className="home-page__header">
        <h1 className="home-page__title">
          <span className="home-page__title-icon">🔢</span>
          Aventura Matemática
        </h1>
        <p className="home-page__subtitle">¡Aprende jugando!</p>
      </header>

      <Character mood="excited" size="small" />

      <div className="home-page__features">
        <div className="home-page__feature">
          <span>🌱</span>
          <p>3 niveles</p>
        </div>
        <div className="home-page__feature">
          <span>⭐</span>
          <p>30 preguntas</p>
        </div>
        <div className="home-page__feature">
          <span>🏆</span>
          <p>Medallas</p>
        </div>
      </div>

      <div className="home-page__actions">
        <Button variant="primary" size="large" fullWidth onClick={onStart}>
          ¡Comenzar! 🚀
        </Button>
        <Button variant="outline" fullWidth onClick={onLevels}>
          Elegir nivel 📋
        </Button>
      </div>
    </div>
  );
}
