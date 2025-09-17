import Lesson from "../components/Lesson";
import Step1Intro from "../components/StepLesson/Step1Intro";
import Step2Origin from "../components/StepLesson/Step2Origin";
import Step3Application from "../components/StepLesson/Step3Application";

export default function LessonPage() {
  const steps = [
    { title: "Mở đầu – Khái niệm và Tính tất yếu của Thời kỳ Quá độ", content: <Step1Intro /> },
    { title: "Nguồn gốc", content: <Step2Origin /> },
    { title: "Ứng dụng", content: <Step3Application /> },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <Lesson
        title="Bài Thuyết Trình: Tư Tưởng Hồ Chí Minh"
        steps={steps}
      />
    </div>
  );
}
