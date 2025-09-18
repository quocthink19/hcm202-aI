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
  const correct = "b";

  const handleAnswer = (value) => {
    setAnswer(value);
    if (value === correct) {
      // 👉 Nếu đúng thì gọi onCorrect
      setTimeout(() => {
        onCorrect();
      }, 3000);
    }
    // 👉 Nếu sai thì không đóng, chỉ highlight đỏ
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
          Thời kỳ quá độ ở Việt Nam bắt đầu mạnh mẽ trên phạm vi cả nước vào năm nào?
        </p>
        <div className="space-y-3">
          <Option value="a" label="a) Sau Cách mạng Tháng Tám 1945" />
          <Option value="b" label="b) Sau khi đất nước thống nhất năm 1975" />
          <Option value="c" label="c) Sau Đổi mới 1986" />
        </div>
        {answer && (
          <p className="mt-4 font-medium">
            {answer === correct
              ? "✅ Chính xác! Sau 1975, Việt Nam bước vào thời kỳ quá độ trên phạm vi cả nước."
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

export default function Step1Intro({ onNextStep }) {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <StepWithAudio
       text={`Khái niệm và tính tất yếu của thời kỳ quá độ:

Theo học thuyết Mác – Lênin, thời kỳ quá độ là giai đoạn chuyển tiếp từ chủ nghĩa tư bản sang chủ nghĩa xã hội.
Đây là thời kỳ trong đó những yếu tố của xã hội cũ và xã hội mới cùng tồn tại, đấu tranh và tác động qua lại lẫn nhau.
Chủ nghĩa tư bản chưa bị xóa bỏ hoàn toàn, trong khi các yếu tố của chủ nghĩa xã hội mới hình thành và phát triển.

Chủ tịch Hồ Chí Minh vận dụng sáng tạo lý luận này vào hoàn cảnh Việt Nam.
Việt Nam là một quốc gia nông nghiệp lạc hậu, trải qua hàng chục năm bị thực dân Pháp đô hộ,
bỏ qua giai đoạn phát triển tư bản chủ nghĩa, tiến thẳng lên xây dựng chủ nghĩa xã hội.
Vì vậy, đất nước buộc phải trải qua một thời kỳ quá độ lâu dài và phức tạp.

Đặc điểm của thời kỳ quá độ ở Việt Nam là vừa xây dựng, vừa cải tạo;
vừa kế thừa những thành tựu tiến bộ của xã hội cũ, vừa đổi mới để phù hợp với mục tiêu xã hội chủ nghĩa.
Đây là quá trình đầy khó khăn, đòi hỏi sự kiên trì, từng bước, không thể nóng vội.

Ví dụ lịch sử:
Sau Cách mạng Tháng Tám năm 1945, Việt Nam giành được độc lập dân tộc,
nhưng nền kinh tế hết sức nghèo nàn, công nghiệp hầu như chưa phát triển,
trình độ dân trí thấp, nạn đói và nạn mù chữ lan rộng.
Chính quyền cách mạng phải vừa bảo vệ thành quả độc lập,
vừa tổ chức xóa nạn đói, diệt giặc dốt, đồng thời bắt đầu xây dựng các yếu tố của nền kinh tế xã hội chủ nghĩa.

Tiếp đó, sau năm 1975, khi đất nước thống nhất,
Việt Nam bước vào thời kỳ quá độ lên chủ nghĩa xã hội trên phạm vi cả nước.
Xuất phát điểm kinh tế cực kỳ thấp, cơ sở vật chất kỹ thuật lạc hậu,
hậu quả nặng nề của chiến tranh kéo dài nhiều thập kỷ,
đòi hỏi quá trình xây dựng và cải tạo lâu dài, có kế hoạch và phù hợp với từng giai đoạn.`}
      backgroundMusic="/audios/nhac-nen.mp3"
      onEnded={() => setShowQuiz(true)} // 👉 callback khi audio phát xong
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
          Mở đầu – Khái niệm và Tính tất yếu của Thời kỳ Quá độ
        </h3>

        {/* 👉 Thêm trích dẫn nổi bật */}
        <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-700 mb-8">
          “Quá độ lên chủ nghĩa xã hội là quá trình lâu dài, phức tạp, 
          cần sự kiên định và từng bước vững chắc.” – Hồ Chí Minh
        </blockquote>

        {/* 👉 Thêm hình minh hoạ */}
    
        {/* 👉 Timeline lịch sử */}
        <ul className="mb-10">
          <TimelineItem year="1945">
            Việt Nam giành độc lập sau Cách mạng Tháng Tám. 
            Bắt đầu xây dựng chính quyền cách mạng, xóa đói giảm nghèo.
          </TimelineItem>
          <TimelineItem year="1954">
            Hiệp định Genève – Miền Bắc bắt đầu công cuộc cải tạo xã hội chủ nghĩa.
          </TimelineItem>
          <TimelineItem year="1975">
            Đất nước thống nhất, tiến vào thời kỳ quá độ trên phạm vi cả nước.
          </TimelineItem>
          <TimelineItem year="1986">
            Công cuộc Đổi mới, tiếp tục phát triển kinh tế thị trường định hướng XHCN.
          </TimelineItem>
        </ul>

        {/* 👉 Quiz chỉ hiển thị sau khi audio xong */}
       {showQuiz && (
    <MiniQuiz
      onClose={() => setShowQuiz(false)}
      onCorrect={() => {
        setShowQuiz(false);
        onNextStep(); // 👉 nhảy sang step 2
      }}
    />
  )}
      </motion.div>
    </StepWithAudio>
  );
}
