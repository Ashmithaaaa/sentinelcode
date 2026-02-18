import { useState } from "react";
import {
  analyzeCode,
  teachCode,
  rewriteCode,
  predictCode,
} from "../services/api";

export default function VoiceAssistant({ code, language, setResult, setCode }) {
  const [listening, setListening] = useState(false);

  function speak(text) {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  async function handleCommand(command) {
    command = command.toLowerCase();

    speak("Processing");

    if (command.includes("analyze")) {
      const res = await analyzeCode(code, language);
      setResult(res);
      speak("Analysis complete");
    } else if (command.includes("teach")) {
      const res = await teachCode(code, language);
      setResult(res);
      speak("Teaching explanation ready");
    } else if (command.includes("rewrite")) {
      const res = await rewriteCode(code, language);
      if (res.fixed_code) setCode(res.fixed_code);
      speak("Code rewritten");
    } else if (command.includes("predict")) {
      const res = await predictCode(code, language);
      setResult(res);
      speak("Prediction finished");
    } else {
      speak("Sorry, I did not understand");
    }
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.start();
    setListening(true);

    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setListening(false);
      handleCommand(text);
    };

    rec.onerror = () => setListening(false);
  }

  return (
    <div style={{ marginBottom: 10 }}>
      <button onClick={startListening}>
        🎤 {listening ? "Listening..." : "Voice Command"}
      </button>
    </div>
  );
}
