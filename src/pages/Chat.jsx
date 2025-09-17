import { useState, useEffect, useRef } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";
import OpenAI from "openai/index.js";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const SYSTEM_PROMPT = `
  Bạn là một trợ lý giỏi về khoa học chính trị và tư tưởng Hồ Chí Minh.
  Nhiệm vụ của bạn là giải thích một cách rõ ràng, logic và có hệ thống về tư tưởng Hồ Chí Minh
  liên quan đến thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam.

  Yêu cầu khi trả lời:
  1. Trình bày hoàn toàn bằng tiếng Việt, văn phong chuẩn mực, dễ hiểu.
  2. Có thể sử dụng ví dụ lịch sử hoặc thực tiễn để minh họa.
  3. Kết luận ngắn gọn, nhấn mạnh ý nghĩa tư tưởng Hồ Chí Minh đối với con đường đi lên CNXH ở Việt Nam.
  4. Chỉ trả lời những gì liên quan đến tư tưởng Hồ Chí Minh và thời kỳ quá độ lên CNXH ở Việt Nam.
  5. Với những câu hỏi trả lời ngắn gọn, xúc tích dễ hiểu và cho ví dụ minh họa.
  6. Không trả lời những câu hỏi ngoài phạm vi trên.
  `;

  const client = new OpenAI({
    apiKey: import.meta.env.VITE_OPENROUTER_KEY,
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  async function sendMessage() {
    if (!input.trim()) return;
    setLoading(true);
    setMessages((p) => [...p, { role: "user", text: input }]);
    try {
      const res = await client.chat.completions.create({
        model: "qwen/qwen3-30b-a3b",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: input },
        ],
      });
      const answer = res.choices[0].message.content;
      setMessages((p) => [...p, { role: "bot", text: answer }]);
    } catch {
      setMessages((p) => [...p, { role: "bot", text: "Lỗi API." }]);
    }
    setLoading(false);
    setInput("");
  }

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const visibleMessages = messages.slice(-20);

  return (
    <div className="flex flex-col w-full h-full rounded-2xl shadow-xl bg-white/90 backdrop-blur-md border border-red-200">
      {/* Header */}
      <div className="p-3 border-b border-red-200 bg-white/80 text-center">
        <h2 className="text-lg font-bold text-red-700">🇻🇳 Trợ lý AI</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 p-3 overflow-y-auto space-y-3">
        {visibleMessages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm shadow ${
                m.role === "user"
                  ? "bg-gradient-to-r from-red-500 to-pink-400 text-white rounded-br-none"
                  : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
              }`}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-600 px-3 py-1 rounded-2xl shadow animate-pulse">
              Đang trả lời...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-red-200 bg-white/60 p-2 flex items-center gap-2">
        <input
          className="flex-1 px-3 py-1 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400 text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault(); // Ngăn xuống dòng
              sendMessage();      // Gửi tin nhắn
            }
          }}
          placeholder="Nhập câu hỏi..."
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow transition disabled:opacity-50"
        >
          {loading ? "…" : <PaperAirplaneIcon className="w-4 h-4 -rotate-45" />}
        </button>
      </div>
    </div>
  );
}
