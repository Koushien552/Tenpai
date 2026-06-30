const editor = document.querySelector("#code-editor");
const output = document.querySelector("#console-output");
const statusText = document.querySelector("#status");
const runButton = document.querySelector("#run-button");
const clearButton = document.querySelector("#clear-button");

let pyodideReadyPromise = null;

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
}

function appendOutput(text) {
  output.textContent += text;
  output.scrollTop = output.scrollHeight;
}

async function loadPython() {
  runButton.disabled = true;
  pyodideReadyPromise = loadPyodide({
    stdout: (text) => appendOutput(`${text}\n`),
    stderr: (text) => appendOutput(`${text}\n`),
  });

  const pyodide = await pyodideReadyPromise;
  setStatus("Ready");
  runButton.disabled = false;
  return pyodide;
}

async function runCode() {
  output.textContent = "";
  setStatus("Running...");
  runButton.disabled = true;

  try {
    const pyodide = await pyodideReadyPromise;
    await pyodide.runPythonAsync(editor.value);
    setStatus("Done");
  } catch (error) {
    appendOutput(`${error.message}\n`);
    setStatus("Error", true);
  } finally {
    runButton.disabled = false;
  }
}

runButton.addEventListener("click", runCode);
clearButton.addEventListener("click", () => {
  output.textContent = "";
  setStatus("Ready");
});

loadPython().catch((error) => {
  appendOutput(`${error.message}\n`);
  setStatus("Load failed", true);
});
