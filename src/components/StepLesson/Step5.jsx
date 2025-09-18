import { useState } from "react";
import { motion } from "framer-motion";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import StepWithAudio from "../StepWithAudio";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

// 👉 Timeline item
function TimelineItem({ year, children }) {
  return (
    <li className="relative pl-10 mb-6">
      <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center
                       rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-md">
        <ExclamationTriangleIcon className="h-4 w-4" />
      </span>
      <time className="block text-sm font-semibold text-cyan-600 mb-1">{year}</time>
      <p className="text-gray-800 leading-relaxed">{children}</p>
    </li>
  );
}

// 👉 Quiz
function MiniQuiz({ onClose, onCorrect }) {
  const [answer, setAnswer] = useState(null);
  const correct = "c";

  const handleAnswer = (value) => {
    setAnswer(value);
    if (value === correct) {
      setTimeout(() => {
        onCorrect();
      }, 2000);
    }
  };

  const Option = ({ value, label }) => (
    <label
      className={`flex items-center space-x-3 p-3 rounded-xl border transition cursor-pointer
        ${
          answer === value
            ? value === correct
              ? "bg-green-100 border-green-400"
              : "bg-red-100 border-red-400"
            : "hover:bg-gray-50 border-gray-300"
        }`}
    >
      <input
        type="radio"
        name="quiz"
        value={value}
        className="hidden"
        onChange={() => handleAnswer(value)}
      />
      <span
        className={`w-5 h-5 rounded-full border flex items-center justify-center
          ${
            answer === value
              ? "border-transparent bg-gradient-to-br from-cyan-400 to-blue-500"
              : ""
          }`}
      >
        {answer === value && <span className="w-2 h-2 bg-white rounded-full" />}
      </span>
      <span className="text-gray-800">{label}</span>
    </label>
  );

  return (
    <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="text-cyan-700 font-bold">Quiz nhanh 📝</DialogTitle>
      <DialogContent>
        <p className="mb-4 text-gray-700">
          Một trong những bài học quan trọng rút ra từ thời kỳ quá độ ở Việt Nam là gì?
        </p>
        <div className="space-y-3">
          <Option value="a" label="Chỉ tập trung phát triển kinh tế, bỏ qua bảo vệ Tổ quốc" />
          <Option value="b" label="Luôn nóng vội, đi tắt đón đầu bằng mọi giá" />
          <Option value="c" label="Kết hợp xây dựng và bảo vệ, lấy dân làm gốc" />
        </div>
        {answer && (
          <p className="mt-4 font-medium">
            {answer === correct
              ? "✅ Chính xác! Bài học lớn là kết hợp xây dựng và bảo vệ, lấy dân làm gốc."
              : "❌ Chưa đúng. Hãy xem lại nội dung phía trên nhé."}
          </p>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Đóng</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function Step5({ onNextStep }) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);

  return (
    <StepWithAudio
      text={`Khó khăn, thách thức – Bài học và liên hệ thực tiễn:

Khó khăn, thách thức:
- Xuất phát điểm thấp, kinh tế lạc hậu, chiến tranh tàn phá nặng nề.
- Ảnh hưởng tư tưởng tiểu nông, sản xuất manh mún.
- Chống phá của các thế lực thù địch, cản trở hội nhập.

Bài học:
- Kết hợp xây dựng và bảo vệ.
- Lấy dân làm gốc, phát huy sức mạnh toàn dân.
- Vừa kiên định mục tiêu CNXH, vừa linh hoạt trong sách lược.

Liên hệ hiện nay:
- Việt Nam tiếp tục CNH-HĐH, phát triển kinh tế tri thức, chuyển đổi số.
- Thành tựu: tăng trưởng GDP ổn định, đời sống nhân dân cải thiện, vị thế quốc tế nâng cao.

Ví dụ, dẫn chứng:
- Đại hội VI (1986): khởi xướng đường lối Đổi mới.
- Giai đoạn 2000–2020: Việt Nam từ nước nghèo vươn lên thu nhập trung bình, là một trong những nền kinh tế phát triển nhanh ở châu Á.`}
      backgroundMusic="/audios/nhac-nen.mp3"
      onEnded={() => setShowQuiz(true)}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto p-8 rounded-3xl bg-white/50 backdrop-blur-md 
                   shadow-2xl border border-white/20
                   bg-gradient-to-br from-cyan-50 via-white to-blue-50"
      >
        <h3 className="text-3xl font-extrabold mb-6 text-cyan-700 drop-shadow-sm">
          Khó khăn, thách thức – Bài học và Liên hệ thực tiễn
        </h3>

        {/* 👉 Trích dẫn */}
        <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-700 mb-8">
          “Lấy dân làm gốc, kết hợp chặt chẽ giữa xây dựng và bảo vệ,
          vừa kiên định mục tiêu, vừa linh hoạt trong sách lược.”
        </blockquote>

        {/* 👉 Timeline */}
        <ul className="mb-10">
          <TimelineItem year="1986">
            Đại hội VI: khởi xướng đường lối Đổi mới, mở ra bước ngoặt phát triển.
          </TimelineItem>
          <TimelineItem year="2000–2020">
            Việt Nam vươn lên nhóm nước thu nhập trung bình,
            trở thành nền kinh tế phát triển nhanh trong khu vực.
          </TimelineItem>
        </ul>

        {/* 👉 Quiz */}
        {showQuiz && (
          <MiniQuiz
            onClose={() => setShowQuiz(false)}
            onCorrect={() => {
              setShowQuiz(false);
              setShowCongrats(true); // 👉 Hiện dialog chúc mừng
            }}
          />
        )}

        {/* 👉 Dialog chúc mừng hoàn thành */}
        <Dialog open={showCongrats} onClose={() => setShowCongrats(false)}>
          <DialogTitle className="text-green-600 font-bold text-xl">
            🎉 Chúc mừng!
          </DialogTitle>
          <DialogContent>
            <p className="text-gray-700">
              Bạn đã hoàn thành chủ đề <b>Thời kỳ quá độ lên CNXH ở Việt Nam</b>.  
              Hãy tiếp tục hành trình học tập nhé 🚀
            </p>
          </DialogContent>
          <DialogActions>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                setShowCongrats(false);
                onNextStep(); // 👉 sang step tiếp theo (nếu có)
              }}
            >
              Tiếp tục
            </Button>
          </DialogActions>
        </Dialog>
      </motion.div>
    </StepWithAudio>
  );
}
