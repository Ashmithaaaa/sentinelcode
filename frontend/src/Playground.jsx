import { useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import {
  analyzeCode,
  rewriteCode,
  teachCode,
  predictCode,
} from "./services/api";

export default function Playground() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [output, setOutput] = useState("");

  // ---------- VOICE ----------
  const utteranceRef = useRef(null);

  function startSpeech() {
    if (!output) return;
    window.speechSynthesis.cancel();
    utteranceRef.current = new SpeechSynthesisUtterance(output);
    window.speechSynthesis.speak(utteranceRef.current);
  }

  function pauseSpeech() {
    window.speechSynthesis.pause();
  }

  function resumeSpeech() {
    window.speechSynthesis.resume();
  }

  function stopSpeech() {
    window.speechSynthesis.cancel();
  }

  // ---------- ACTIONS ----------
  async function handleAnalyze() {
    const res = await analyzeCode(code, language);

    let text = res.analysis || "";

    // remove markdown/code blocks
    text = text.replace(/```[\s\S]*?```/g, "");
    text = text.replace(/[#*_]/g, "");

    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l)
      .slice(0, 6);

    const formatted =
      "🧠 Analysis\n" + lines.map((l) => "• 📌 " + l).join("\n");

    setOutput(formatted || "🧠 Analysis\n• No analysis available");
  }

  async function handleTeach() {
    const res = await teachCode(code, language);

    let text = res.explanation || "";

    text = text.replace(/```[\s\S]*?```/g, "");
    text = text.replace(/[#*_]/g, "");

    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l)
      .slice(0, 5);

    const formatted =
      "📘 Teaching\n" + lines.map((l) => "• ✨ " + l).join("\n");

    setOutput(formatted || "📘 Teaching\n• No teaching output");
  }

  async function handleRewrite() {
    const res = await rewriteCode(code, language);

    let fixed = res.fixed_code || "";

    // Remove markdown code fences if present
    fixed = fixed.replace(/```[\s\S]*?```/g, "").trim();

    setOutput(fixed || "No rewritten code returned.");
  }

  async function handlePredict() {
    const res = await predictCode(code, language);

    if (!res.predictions || res.predictions.length === 0) {
      setOutput("✅ No issues detected.");
      return;
    }

    const short = res.predictions
      .map(
        (p, i) =>
          `🔴 Issue ${i + 1}: ${p.type} (${p.severity})
Line ${p.line} → ${p.message}
Fix: ${p.suggestion}
`,
      )
      .join("\n");

    setOutput(short);
  }

  return (
    <div style={styles.page}>
      {/* LEFT */}
      <div style={styles.left}>
        <h2>SentinelCode Editor</h2>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={styles.select}
        >
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
          <option value="java">Java</option>
          <option value="c">C</option>
          <option value="cpp">C++</option>
        </select>

        <Editor
          height="420px"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(v) => setCode(v || "")}
        />

        <div style={styles.buttons}>
          <button onClick={handleAnalyze}>Analyze</button>
          <button onClick={handleRewrite}>Rewrite</button>
          <button onClick={handleTeach}>Teach</button>
          <button onClick={handlePredict}>Predict</button>
        </div>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <h2>Output</h2>

        <div style={styles.voiceBar}>
          <button onClick={startSpeech}>▶ Start</button>
          <button onClick={pauseSpeech}>⏸ Pause</button>
          <button onClick={resumeSpeech}>⏯ Resume</button>
          <button onClick={stopSpeech}>⏹ Stop</button>
        </div>

        <pre style={styles.outputBox}>{output || "No output yet"}</pre>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    background: "#020617",
    color: "white",
  },

  left: {
    width: "50%",
    padding: 15,
  },

  right: {
    width: "50%",
    padding: 15,
    borderLeft: "1px solid #1e293b",
  },

  select: {
    marginBottom: 10,
    padding: 6,
    background: "#0f172a",
    color: "white",
  },

  buttons: {
    marginTop: 15,
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
  },

  voiceBar: {
    display: "flex",
    gap: 10,
    marginBottom: 10,
  },

  outputBox: {
    background: "#020617",
    border: "1px solid #334155",
    padding: 18,
    minHeight: 420,
    whiteSpace: "pre-wrap",
    overflowY: "auto",
    borderRadius: 12,
    fontSize: 15,
    lineHeight: 1.8,
    fontFamily: "monospace",
  },
};
