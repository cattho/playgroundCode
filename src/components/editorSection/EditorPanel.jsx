import PropTypes from "prop-types";
import { Editor } from "@monaco-editor/react";

const THEME_NAME = "playground-dark";
let themeDefined = false;

const EDITOR_OPTIONS = {
  minimap: { enabled: false },
  fontSize: 14,
  lineHeight: 22,
  fontFamily:
    '"JetBrains Mono", "Fira Code", "Cascadia Code", Consolas, monospace',
  fontLigatures: true,
  padding: { top: 14, bottom: 14 },
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 2,
  smoothScrolling: true,
  cursorBlinking: "smooth",
  cursorSmoothCaretAnimation: "on",
  renderLineHighlight: "all",
  overviewRulerLanes: 0,
  hideCursorInOverviewRuler: true,
  guides: { indentation: true },
  wordWrap: "on",
  scrollbar: {
    verticalScrollbarSize: 10,
    horizontalScrollbarSize: 10,
    useShadows: false,
  },
};

function defineTheme(monaco) {
  if (themeDefined) return;
  monaco.editor.defineTheme(THEME_NAME, {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "5b6b85", fontStyle: "italic" },
      { token: "keyword", foreground: "c792ea" },
      { token: "string", foreground: "a5e075" },
      { token: "number", foreground: "f78c6c" },
      { token: "tag", foreground: "7dd3fc" },
      { token: "attribute.name", foreground: "c792ea" },
      { token: "attribute.value", foreground: "a5e075" },
    ],
    colors: {
      "editor.background": "#10141c",
      "editor.foreground": "#e6edf3",
      "editorLineNumber.foreground": "#3a465c",
      "editorLineNumber.activeForeground": "#8b96a8",
      "editorCursor.foreground": "#22d3ee",
      "editor.selectionBackground": "#264f78",
      "editor.inactiveSelectionBackground": "#1e3a5f",
      "editor.lineHighlightBackground": "#151a23",
      "editorGutter.background": "#10141c",
      "editorWidget.background": "#151a23",
      "editorWidget.border": "#263042",
      "editorIndentGuide.background1": "#1e2635",
      "editorIndentGuide.activeBackground1": "#2f3b52",
      "editorBracketMatch.background": "#1e3a5f",
      "editorBracketMatch.border": "#22d3ee",
    },
  });
  themeDefined = true;
}

/**
 * Panel de editor reutilizable (HTML, CSS, JS) con cabecera de lenguaje.
 */
const EditorPanel = ({ title, language, value, onChange, accent, area }) => {
  return (
    <section className={`panel editor-panel${area ? ` panel--${area}` : ""}`}>
      <header className="panel__header">
        <span
          className="panel__dot"
          style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
          aria-hidden="true"
        />
        <h2 className="panel__title">{title}</h2>
        <span className="panel__badge">{language}</span>
      </header>

      <div className="panel__body">
        <Editor
          height="100%"
          theme={THEME_NAME}
          language={language}
          value={value ?? ""}
          onChange={(next) => onChange(next ?? "")}
          beforeMount={defineTheme}
          loading={<div className="editor-loading">Cargando editor…</div>}
          options={EDITOR_OPTIONS}
        />
      </div>
    </section>
  );
};

EditorPanel.propTypes = {
  title: PropTypes.string.isRequired,
  language: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  accent: PropTypes.string,
  area: PropTypes.string,
};

EditorPanel.defaultProps = {
  value: "",
  accent: "#6366f1",
  area: undefined,
};

export default EditorPanel;
