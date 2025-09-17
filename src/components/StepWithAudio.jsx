// src/components/StepWithAudio.jsx
import React from "react";

export default function StepWithAudio({ text, children }) {
  const speak = () => {
    // Dừng mọi giọng đọc đang phát (nếu có)
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN";  // giọng tiếng Việt
    utterance.rate = 1;        // tốc độ đọc (0.1–10)
    utterance.pitch = 1;       // cao độ (0–2)
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div>
      {children}
      <button
        onClick={speak}
        className="mt-4 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        🔊 Nghe đọc
      </button>
    </div>
  );
}
