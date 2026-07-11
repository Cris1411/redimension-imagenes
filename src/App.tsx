
import { useEffect, useState } from 'react';
import { ImageEditor } from './components/ImageEditor/ImageEditor';
import './App.css';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

function App() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;

    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="app-header__logo">
          <span className="app-header__logo-icon">✨</span>
          <span className="app-header__logo-text">Forja de Pixeles</span>
          <span className="app-header__logo-badge">Beta</span>
        </div>
        <div className="app-header__tagline">
          Redimensionador de imágenes · 100% en tu navegador · Privado y gratuito
        </div>
        <div className="app-header__actions">
          {deferredPrompt && (
            <button type="button" className="header-link install-button" onClick={handleInstallClick}>
              ⬇ Instalar app
            </button>
          )}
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
        <div className="app-footer__content">
          <p className="app-footer__text">
            Hecho con ❤️ · Todo el procesamiento ocurre en tu navegador, sin subir archivos a servidores.
          </p>
          <p className="app-footer__author">Cristian R. Sánchez · 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
