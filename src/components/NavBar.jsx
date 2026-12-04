import PropTypes from "prop-types";

const PlayIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.29-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
  </svg>
);

const ResetIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3v12" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 21h14" />
  </svg>
);

const NavBar = ({
  onRun,
  onReset,
  onDownload,
  autoRun,
  onToggleAutoRun,
}) => {
  return (
    <header className="app-header">
      <div className="brand">
        <img
          src="/android-chrome-192x192.png"
          alt="Logo de Code Playground"
          className="brand__logo"
        />
        <div className="brand__text">
          <span className="brand__title">Code Playground</span>
          <span className="brand__subtitle">HTML · CSS · JS en vivo</span>
        </div>
      </div>

      <div className="app-header__actions">
        <button
          type="button"
          className={`toggle${autoRun ? " toggle--on" : ""}`}
          onClick={onToggleAutoRun}
          aria-pressed={autoRun}
          title="Ejecutar automáticamente mientras escribes"
        >
          <span className="toggle__track" aria-hidden="true">
            <span className="toggle__thumb" />
          </span>
          <span className="toggle__label">Auto-run</span>
        </button>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={onDownload}
          title="Descargar el resultado como HTML"
        >
          <DownloadIcon />
          <span className="btn__label">Download</span>
        </button>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={onReset}
          title="Restaurar el código de ejemplo"
        >
          <ResetIcon />
          <span className="btn__label">Reset</span>
        </button>

        <button
          type="button"
          className="btn btn--primary"
          onClick={onRun}
          title="Ejecutar (Ctrl/Cmd + Enter)"
        >
          <PlayIcon />
          <span className="btn__label">Run</span>
          <kbd className="btn__kbd">⌘↵</kbd>
        </button>
      </div>
    </header>
  );
};

NavBar.propTypes = {
  onRun: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  onDownload: PropTypes.func.isRequired,
  autoRun: PropTypes.bool.isRequired,
  onToggleAutoRun: PropTypes.func.isRequired,
};

export default NavBar;
