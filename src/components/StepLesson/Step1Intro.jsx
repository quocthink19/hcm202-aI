import StepWithAudio from "../StepWithAudio";

export default function Step1Intro() {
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
    >
      <div>
        <h3 className="text-xl font-semibold mb-3">
          Mở đầu – Khái niệm và Tính tất yếu của Thời kỳ Quá độ
        </h3>

        <p className="mb-2">
          <strong>Theo học thuyết Mác – Lênin:</strong> Thời kỳ quá độ là giai
          đoạn chuyển tiếp từ <em>chủ nghĩa tư bản</em> sang
          <em> chủ nghĩa xã hội</em>. Trong giai đoạn này, những yếu tố của xã
          hội cũ và xã hội mới cùng tồn tại, đấu tranh và tác động qua lại.
        </p>

        <p className="mb-2">
          <strong>Vận dụng của Hồ Chí Minh:</strong> Việt Nam bỏ qua giai đoạn
          tư bản, tiến thẳng lên xây dựng CNXH, nên phải trải qua thời kỳ quá
          độ lâu dài và phức tạp.
        </p>

        <p className="mb-2">
          <strong>Đặc điểm:</strong> vừa xây dựng, vừa cải tạo; kế thừa thành tựu
          của xã hội cũ, đồng thời đổi mới cho mục tiêu xã hội chủ nghĩa.
        </p>

        <h4 className="text-lg font-semibold mb-1">Ví dụ lịch sử:</h4>
        <ul className="list-disc ml-6 space-y-1">
          <li>
            <strong>Sau Cách mạng Tháng Tám 1945:</strong> Nền kinh tế nghèo,
            nạn đói, mù chữ; vừa bảo vệ độc lập vừa bắt đầu xây dựng các yếu tố
            kinh tế xã hội chủ nghĩa.
          </li>
          <li>
            <strong>Sau 1975:</strong> Đất nước thống nhất, xuất phát điểm rất
            thấp, đòi hỏi quá trình xây dựng – cải tạo lâu dài, có kế hoạch.
          </li>
        </ul>
      </div>
    </StepWithAudio>
  );
}
