import { useState } from "react";
import { motion } from "framer-motion";
import { ClockIcon } from "@heroicons/react/24/outline";
import StepWithAudio from "../StepWithAudio";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

// 👉 Timeline item component
function TimelineItem({ year, children }) {
  return (
    <li className="relative pl-10 mb-8">
      <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center
                       rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-md">
        <ClockIcon className="h-4 w-4" />
      </span>
      <time className="block text-sm font-semibold text-cyan-600 mb-1">{year}</time>
      <p className="text-gray-800 leading-relaxed">{children}</p>
    </li>
  );
}

// 👉 Mini quiz
function MiniQuiz({ onClose, onCorrect }) {
  const [answer, setAnswer] = useState(null);
  const correct = "c";

  const handleAnswer = (value) => {
    setAnswer(value);
    if (value === correct) {
      setTimeout(() => {
        onCorrect();
      }, 3000);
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
      <DialogTitle className="text-cyan-700 font-bold">
        Quiz nhanh 📝
      </DialogTitle>
      <DialogContent>
        <p className="mb-4 text-gray-700">
          Trong lĩnh vực kinh tế của thời kỳ quá độ, Nhà nước giữ vai trò gì?
        </p>
        <div className="space-y-3">
          <Option value="a" label=" Phụ trợ" />
          <Option value="b" label=" Thứ yếu" />
          <Option value="c" label=" Chủ đạo" />
          <Option value="d" label=" Không tham gia" />
        </div>
        {answer && (
          <p className="mt-4 font-medium">
            {answer === correct
              ? "✅ Chính xác! Trong thời kỳ quá độ, Nhà nước giữ vai trò chủ đạo trong nền kinh tế."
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

export default function Step3Content({ onNextStep }) {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <StepWithAudio
      text={`Nội dung cơ bản trong thời kỳ quá độ (Kinh tế – Chính trị – Văn hóa):

Chính trị:
- Xây dựng Nhà nước của dân, do dân, vì dân.
- Tăng cường vai trò lãnh đạo của Đảng.

Kinh tế:
- Phát triển lực lượng sản xuất.
- Cải tạo quan hệ sản xuất theo định hướng Xã Hội Chủ Nghĩa.
- Phát triển nền kinh tế nhiều thành phần nhưng Nhà nước giữ vai trò chủ đạo.

Văn hóa – xã hội:
- Nâng cao dân trí, xóa bỏ tàn dư lạc hậu, xây dựng con người mới Xã Hội Chủ Nghĩa.

Ví dụ:
- Miền Bắc những năm 1960: phát triển công nghiệp nặng, cải tạo công thương nghiệp tư bản tư doanh.
- Sau Đổi mới 1986: xây dựng kinh tế nhiều thành phần, thừa nhận kinh tế tư nhân, mở cửa hội nhập quốc tế.`}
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
          Nội dung cơ bản trong thời kỳ quá độ
        </h3>

        <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-700 mb-8">
          “Trong thời kỳ quá độ, chính trị, kinh tế và văn hóa phải phát triển đồng bộ,
           dưới sự lãnh đạo của Đảng và vai trò chủ đạo của Nhà nước.”
        </blockquote>

        {/* 👉 Timeline minh họa */}
        <ul className="mb-10">
          <TimelineItem year="1960s">
            Miền Bắc phát triển công nghiệp nặng, cải tạo công thương nghiệp tư bản tư doanh.
          </TimelineItem>
          <TimelineItem year="1986">
            Công cuộc Đổi mới: kinh tế nhiều thành phần, thừa nhận kinh tế tư nhân, mở cửa hội nhập.
          </TimelineItem>
        </ul>

        {/* 👉 Quiz */}
        {showQuiz && (
          <MiniQuiz
            onClose={() => setShowQuiz(false)}
            onCorrect={() => {
              setShowQuiz(false);
              onNextStep();
            }}
          />
        )}
      </motion.div>
    </StepWithAudio>
  );
}
