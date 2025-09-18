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
      <span
        className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center
                       rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-md"
      >
        <ClockIcon className="h-4 w-4" />
      </span>
      <time className="block text-sm font-semibold text-cyan-600 mb-1">
        {year}
      </time>
      <p className="text-gray-800 leading-relaxed">{children}</p>
    </li>
  );
}

// 👉 Mini quiz
function MiniQuiz({ onClose, onCorrect }) {
  const [answer, setAnswer] = useState(null);
  const correct = "a";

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
          Nhiệm vụ trung tâm trong thời kỳ quá độ ở Việt Nam là gì?
        </p>
        <div className="space-y-3">
          <Option value="a" label="a) Công nghiệp hóa, hiện đại hóa" />
          <Option value="b" label="b) Thương mại hóa" />
          <Option value="c" label="c) Toàn cầu hóa" />
          <Option value="d" label="d) Tin học hóa" />
        </div>
        {answer && (
          <p className="mt-4 font-medium">
            {answer === correct
              ? "✅ Chính xác! Công nghiệp hóa, hiện đại hóa là nhiệm vụ trung tâm trong thời kỳ quá độ."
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

export default function Step4Content({ onNextStep }) {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <StepWithAudio
      text={`Phương hướng, biện pháp thực hiện thời kỳ quá độ:

- Công nghiệp hóa, hiện đại hóa là nhiệm vụ trung tâm.
- Kết hợp cải tạo cái cũ và xây dựng cái mới, từng bước vững chắc, không chủ quan nóng vội.
- Phát huy dân chủ, sức mạnh toàn dân; đoàn kết dân tộc.
- Kết hợp sức mạnh dân tộc với sức mạnh thời đại, mở rộng quan hệ quốc tế.

Ví dụ:
- 1960 – 1975: miền Bắc tiến hành công nghiệp hóa XHCN song song với cải tạo nông nghiệp.
- Sau 1986: đổi mới tư duy, phát triển kinh tế thị trường định hướng XHCN, gia nhập ASEAN (1995), WTO (2007).`}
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
          Phương hướng, biện pháp thời kỳ quá độ
        </h3>

        <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-700 mb-8">
          “Công nghiệp hóa, hiện đại hóa là nhiệm vụ trung tâm, gắn với đoàn kết
          dân tộc và mở rộng quan hệ quốc tế.”
        </blockquote>

        {/* 👉 Timeline minh họa */}
        <ul className="mb-10">
          <TimelineItem year="1960 – 1975">
            Miền Bắc tiến hành công nghiệp hóa XHCN song song với cải tạo nông
            nghiệp.
          </TimelineItem>
          <TimelineItem year="1986 – nay">
            Đổi mới, phát triển kinh tế thị trường định hướng XHCN, hội nhập
            ASEAN (1995), WTO (2007).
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
