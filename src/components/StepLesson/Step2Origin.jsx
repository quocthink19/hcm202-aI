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
      <DialogTitle className="text-cyan-700 font-bold">Quiz nhanh 📝</DialogTitle>
      <DialogContent>
        <p className="mb-4 text-gray-700">
          Thời kỳ bao cấp ở Việt Nam chủ yếu rơi vào giai đoạn nào?
        </p>
        <div className="space-y-3">
          <Option value="a" label=" 1954 – 1975" />
          <Option value="b" label=" Sau Đổi mới 1986" />
          <Option value="c" label=" 1976 – 1985" />
        </div>
        {answer && (
          <p className="mt-4 font-medium">
            {answer === correct
              ? "✅ Chính xác! Thời kỳ bao cấp diễn ra chủ yếu từ 1976 – 1985."
              : "❌ Chưa đúng. Hãy xem lại phần đặc điểm phía trên nhé."}
          </p>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Đóng</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function Step2Origin({ onNextStep }) {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <StepWithAudio
      text={`Đặc điểm và tính chất của thời kỳ quá độ ở Việt Nam.

Hồ Chí Minh chỉ rõ:
- Nền sản xuất nhỏ là phổ biến, lực lượng sản xuất yếu kém.
- Kinh tế tồn tại nhiều thành phần đan xen như quốc doanh, tập thể, tư nhân, tiểu nông.
- Có sự đấu tranh gay gắt giữa cái mới và cái cũ.
- Đây là thời kỳ lâu dài, khó khăn, phức tạp.

Ví dụ, dẫn chứng:
- Thập kỷ 1954 đến 1975: Miền Bắc xây dựng chủ nghĩa xã hội, cải tạo quan hệ sản xuất, phát triển hợp tác xã.
- Thời kỳ bao cấp từ 1976 đến 1985: nền kinh tế kế hoạch hóa tập trung còn nhiều hạn chế, dẫn tới khủng hoảng, đời sống nhân dân khó khăn.`}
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
          Bước 2 – Đặc điểm và Tính chất của Thời kỳ Quá độ
        </h3>

        {/* 👉 Trích dẫn nổi bật */}
        <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-700 mb-8">
          “Thời kỳ quá độ là thời kỳ lâu dài, khó khăn và phức tạp – Hồ Chí Minh”
        </blockquote>

        {/* 👉 Ý chính */}
        <ul className="list-disc list-inside mb-10 space-y-2 text-gray-800">
          <li>Sản xuất nhỏ phổ biến, lực lượng sản xuất yếu kém.</li>
          <li>Kinh tế nhiều thành phần đan xen.</li>
          <li>Đấu tranh gay gắt giữa cái mới và cái cũ.</li>
          <li>Là giai đoạn lâu dài, phức tạp, khó khăn.</li>
        </ul>

        {/* 👉 Timeline minh họa */}
        <ul className="mb-10">
          <TimelineItem year="1954 – 1975">
            Miền Bắc xây dựng CNXH, cải tạo quan hệ sản xuất, phát triển hợp tác xã.
          </TimelineItem>
          <TimelineItem year="1976 – 1985">
            Thời kỳ bao cấp, kinh tế kế hoạch hóa tập trung còn nhiều hạn chế, khủng hoảng.
          </TimelineItem>
        </ul>

        {/* 👉 Quiz sau khi audio kết thúc */}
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
