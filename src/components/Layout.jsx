import { Outlet } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Navbar";
import Chat from "../pages/Chat";
import Draggable from "react-draggable";

export default function Layout() {
  const [openChat, setOpenChat] = useState(false);

  return (
    <div className="relative min-h-screen">
      {/* Navbar luôn hiển thị */}
      <Navbar />

      {/* Nội dung page */}
      <div className="pt-16">
        <Outlet />
      </div>

      {/* 🔘 Nút bật/tắt Chat */}
      <button
        onClick={() => setOpenChat(!openChat)}
        className="
          fixed bottom-6 right-6
          bg-red-500 hover:bg-red-600 text-white
          p-4 rounded-full shadow-lg
          transition-transform duration-200 hover:scale-110
          z-[9999]
        "
      >
        💬
      </button>

      {/* 💬 Hộp chat kéo thả */}
      {openChat && (
        <Draggable>
          <div
            className="
              fixed bottom-20 right-6
              w-[500px] h-[600px]   /* 👈 to hơn, chữ nhật */
              z-[9999] cursor-move
            "
          >
            <Chat />
          </div>
        </Draggable>
      )}
    </div>
  );
}
