// src/components/StepWithAudio.jsx
import React, { useState, useRef } from "react";

export default function StepWithAudio({ text, children, onEnded }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const utteranceRef = useRef(null);

  const startSpeak = () => {
    // Hủy mọi giọng đọc cũ trước khi đọc mới
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN";
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      if (onEnded) onEnded();
    };

    utteranceRef.current = utterance;
    setIsPlaying(true);
    setIsPaused(false);
    window.speechSynthesis.speak(utterance);
  };

  const pauseSpeak = () => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const resumeSpeak = () => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const stopSpeak = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  return (
    <div>
      {children}

      <div className="mt-4 flex gap-2">
        {/* Bắt đầu đọc */}
        {!isPlaying && (
          <button
            onClick={startSpeak}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            🔊 Nghe đọc
          </button>
        )}

        {/* Tạm dừng */}
        {isPlaying && !isPaused && (
          <button
            onClick={pauseSpeak}
            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            ⏸ Tạm dừng
          </button>
        )}

        {/* Tiếp tục */}
        {isPlaying && isPaused && (
          <button
            onClick={resumeSpeak}
            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
          >
            ▶️ Tiếp tục
          </button>
        )}

        {/* Dừng hẳn */}
        {isPlaying && (
          <button
            onClick={stopSpeak}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
          >
            ⏹ Dừng
          </button>
        )}
      </div>
    </div>
  );
}
