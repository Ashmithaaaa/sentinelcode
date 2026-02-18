import Editor from "@monaco-editor/react";

export default function CodeEditor({ code, setCode, language, decorations }) {
  function handleMount(editor, monaco) {
    if (decorations && decorations.length > 0) {
      editor.deltaDecorations([], decorations);
    }
  }

  return (
    <Editor
      height="400px"
      language={language}
      theme="vs-dark"
      value={code}
      onChange={(value) => setCode(value || "")}
      onMount={handleMount}
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        automaticLayout: true,
      }}
    />
  );
}
