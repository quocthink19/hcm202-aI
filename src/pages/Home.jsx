import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import Chat from "./Chat";

export default function Home() {
  const [openChat, setOpenChat] = useState(false);
  const [pos, setPos] = useState({ x: 20, y: 100 }); // vị trí mặc định
  const dragData = useRef({ offsetX: 0, offsetY: 0, dragging: false });

  const handleMouseDown = (e) => {
    dragData.current.dragging = true;
    dragData.current.offsetX = e.clientX - pos.x;
    dragData.current.offsetY = e.clientY - pos.y;

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (!dragData.current.dragging) return;
    setPos({
      x: e.clientX - dragData.current.offsetX,
      y: e.clientY - dragData.current.offsetY,
    });
  };

  const handleMouseUp = () => {
    dragData.current.dragging = false;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Video nền */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/background.mp4" type="video/mp4" />
        Trình duyệt của bạn không hỗ trợ video nền.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Nội dung chính */}
      <div className="relative max-w-3xl bg-white/90 rounded-2xl shadow-2xl p-8 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-red-700 mb-6 tracking-wide">
          Tư tưởng Hồ Chí Minh<br />
          <span className="text-yellow-500">Thời kỳ quá độ lên CNXH</span>
        </h2>

        <Link
          to="/lesson"
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-red-900 font-semibold px-8 py-3 rounded-full shadow-md transition-transform duration-200 hover:scale-105"
        >
          Học ngay
        </Link>
      </div>

      {/* 🟠 Bong bóng chat */}
      <button
        onClick={() => setOpenChat(!openChat)}
        className="fixed bottom-6 right-6 bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg transition-transform duration-200 hover:scale-110 z-50"
      >
        💬
      </button>

      {/* Hộp chat kéo thả */}
      {openChat && (
        <div
          style={{
            position: "fixed",
            top: pos.y,
            left: pos.x,
            width: "350px",
            height: "500px",
            cursor: "grab",
            zIndex: 50,
          }}
          onMouseDown={handleMouseDown}
        >
          <Chat />
        </div>
      )}
    </div>
  );
}
