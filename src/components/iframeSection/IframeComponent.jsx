import PropTypes from "prop-types";

const RefreshIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12a9 9 0 1 1-3.5-7.1" />
    <path d="M21 3v6h-6" />
  </svg>
);

const IframeComponent = ({ doc, onRefresh }) => {
  return (
    <section className="panel preview-panel panel--preview">
      <header className="panel__header">
        <div className="preview-dots" aria-hidden="true">
          <span className="preview-dots__dot preview-dots__dot--red" />
          <span className="preview-dots__dot preview-dots__dot--yellow" />
          <span className="preview-dots__dot preview-dots__dot--green" />
        </div>
        <h2 className="panel__title">Preview</h2>
        <span className="panel__badge">live</span>
        <button
          type="button"
          className="icon-btn"
          onClick={onRefresh}
          title="Recargar preview"
          aria-label="Recargar preview"
        >
          <RefreshIcon />
        </button>
      </header>

      <div className="preview-panel__frame">
        <iframe
          srcDoc={doc}
          title="Live preview del código"
          sandbox="allow-scripts allow-modals allow-forms allow-popups"
        />
      </div>
    </section>
  );
};

IframeComponent.propTypes = {
  doc: PropTypes.string.isRequired,
  onRefresh: PropTypes.func.isRequired,
};

export default IframeComponent;
