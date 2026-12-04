import { useCallback, useEffect, useState } from "react";
import "./styles/mainStyles.css";
import NavBar from "./components/NavBar";
import HtmlSection from "./components/htmlSection/HtmlSection";
import CssSection from "./components/cssSection/CssSection";
import JavaScriptSection from "./components/javaScriptSection/JavaScriptSection";
import IframeComponent from "./components/iframeSection/IframeComponent";
import { buildDocument } from "./utils/buildDocument";
import { usePersistentState } from "./hooks/usePersistentState";

const INITIAL_HTML = `<!DOCTYPE html>
<html lang="es">
  <head>
    <title>Hola, Dev</title>
  </head>
  <body>
    <main class="card">
      <span class="badge">Code Playground</span>
      <h1 class="title" id="greetings"></h1>
      <p class="subtitle">
        Edita el HTML, CSS y JS y mira el resultado en vivo.
      </p>
      <button class="btn" id="spark">¡Sorpréndeme!</button>
    </main>
  </body>
</html>`;

const INITIAL_CSS = `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: radial-gradient(circle at 30% 20%, #eef2ff, #f8fafc 60%);
  color: #0f172a;
}

.card {
  text-align: center;
  padding: 48px 40px;
  max-width: 460px;
}

.badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #4f46e5;
  background: #e0e7ff;
  padding: 6px 12px;
  border-radius: 999px;
}

.title {
  font-size: 2.2rem;
  margin: 18px 0 8px;
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.subtitle {
  color: #475569;
  line-height: 1.6;
  margin: 0 0 24px;
}

.btn {
  border: 0;
  cursor: pointer;
  padding: 12px 22px;
  border-radius: 12px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  box-shadow: 0 10px 24px rgba(79, 70, 229, 0.3);
  transition: transform 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
}`;

const INITIAL_JS = `const saludo = "¡Hola, Dev!";
document.getElementById("greetings").textContent = saludo;

const btn = document.getElementById("spark");
const colors = ["#4f46e5", "#06b6d4", "#ec4899", "#f59e0b", "#10b981"];

btn.addEventListener("click", () => {
  const color = colors[Math.floor(Math.random() * colors.length)];
  document.querySelector(".title").style.backgroundImage =
    "linear-gradient(135deg, " + color + ", #06b6d4)";
});`;

const AUTORUN_DELAY = 550;

function App() {
  const [htmlCode, setHtmlCode] = usePersistentState("cp:html", INITIAL_HTML);
  const [cssCode, setCssCode] = usePersistentState("cp:css", INITIAL_CSS);
  const [jsCode, setJsCode] = usePersistentState("cp:js", INITIAL_JS);
  const [autoRun, setAutoRun] = usePersistentState("cp:autoRun", true);

  const [previewDoc, setPreviewDoc] = useState(() =>
    buildDocument(htmlCode, cssCode, jsCode)
  );
  const [lastRun, setLastRun] = useState(null);

  const runNow = useCallback(() => {
    setPreviewDoc(buildDocument(htmlCode, cssCode, jsCode));
    setLastRun(new Date());
  }, [htmlCode, cssCode, jsCode]);

  // Auto-run con debounce: evita recargar el iframe en cada tecla.
  useEffect(() => {
    if (!autoRun) return undefined;
    const timeout = setTimeout(() => {
      setPreviewDoc(buildDocument(htmlCode, cssCode, jsCode));
      setLastRun(new Date());
    }, AUTORUN_DELAY);
    return () => clearTimeout(timeout);
  }, [htmlCode, cssCode, jsCode, autoRun]);

  // Atajo de teclado: Ctrl/Cmd + Enter ejecuta al instante.
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        runNow();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [runNow]);

  const resetCode = useCallback(() => {
    const confirmed = window.confirm(
      "¿Restaurar el código de ejemplo? Se perderán tus cambios actuales."
    );
    if (!confirmed) return;

    setHtmlCode(INITIAL_HTML);
    setCssCode(INITIAL_CSS);
    setJsCode(INITIAL_JS);
    setPreviewDoc(buildDocument(INITIAL_HTML, INITIAL_CSS, INITIAL_JS));
    setLastRun(new Date());
  }, [setHtmlCode, setCssCode, setJsCode]);

  const downloadCode = useCallback(() => {
    const doc = buildDocument(htmlCode, cssCode, jsCode);
    const blob = new Blob([doc], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "playground.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [htmlCode, cssCode, jsCode]);

  const lastRunLabel = lastRun
    ? lastRun.toLocaleTimeString("es", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "—";

  return (
    <div className="app">
      <NavBar
        onRun={runNow}
        onReset={resetCode}
        onDownload={downloadCode}
        autoRun={autoRun}
        onToggleAutoRun={() => setAutoRun((prev) => !prev)}
      />

      <main className="workspace">
        <HtmlSection htmlCode={htmlCode} setHtmlCode={setHtmlCode} />
        <CssSection cssCode={cssCode} setCssCode={setCssCode} />
        <JavaScriptSection jsCode={jsCode} setJsCode={setJsCode} />
        <IframeComponent doc={previewDoc} onRefresh={runNow} />
      </main>

      <footer className="statusbar">
        <span className="statusbar__item">
          <span
            className={`status-dot${autoRun ? "" : " status-dot--paused"}`}
            aria-hidden="true"
          />
          {autoRun ? "Auto-run activo" : "Auto-run pausado"}
        </span>
        <span className="statusbar__item">Última ejecución: {lastRunLabel}</span>
        <span className="statusbar__spacer" />
        <span className="statusbar__item">
          Hecho por Sebastian Giraldo{" "}
          <span role="img" aria-label="gato">
            🐱
          </span>
        </span>
      </footer>
    </div>
  );
}

export default App;
