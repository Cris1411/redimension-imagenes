
import { ImageEditor } from './components/ImageEditor/ImageEditor';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="app-header__logo">
          <span className="app-header__logo-icon">✨</span>
          <span className="app-header__logo-text">PixelForge</span>
          <span className="app-header__logo-badge">Beta</span>
        </div>
        <div className="app-header__tagline">
          Redimensionador de imágenes · 100% en tu navegador · Privado y gratuito
        </div>
        <div className="app-header__actions">
          <a
            href="https://github.com"
            className="header-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            ⭐ GitHub
          </a>
        </div>
      </header>

      {/* Editor principal */}
      <main className="app-main">
        <ImageEditor />
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Hecho con ❤️ · Todo el procesamiento ocurre en tu navegador, nunca se sube nada a ningún servidor
        </p>
      </footer>
    </div>
  );
}

export default App;
