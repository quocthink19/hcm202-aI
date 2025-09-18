import { useState } from "react";
import Step1Intro from "./StepLesson/Step1Intro";
import Step2Origin from "./StepLesson/Step2Origin";
import Step3Application from "./StepLesson/Step3Application";
import Step4 from "./StepLesson/Step4";
import Step5 from "./StepLesson/Step5";

export default function Lesson({ title }) {
  const [current, setCurrent] = useState(0);

  const next = () => current < steps.length - 1 && setCurrent(current + 1);
  const prev = () => current > 0 && setCurrent(current - 1);

  const steps = [
  { content: Step1Intro },
  { content: Step2Origin },
  { content: Step3Application },
  { content: Step4},
  { content: Step5 },
];
  // inject prop onNextStep cho từng step
  const CurrentStep = steps[current].content;

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white shadow-lg rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-red-700 text-white py-4 text-center">
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>

      {/* Nội dung mỗi step */}
      <div className="p-6 text-gray-800 leading-relaxed prose prose-lg max-w-none">
        <CurrentStep onNextStep={next} />
      </div>

      {/* Điều hướng */}
      <div className="flex justify-between items-center p-4 bg-gray-100">
        <button
          onClick={prev}
          disabled={current === 0}
          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md disabled:opacity-40"
        >
          Trang Trước
        </button>
        <span className="font-medium">
          {current + 1} / {steps.length}
        </span>
        <button
          onClick={next}
          disabled={current === steps.length - 1}
          className="px-4 py-2 bg-red-600 text-white rounded-md disabled:opacity-40"
        >
          Trang sau
        </button>
      </div>
    </div>
  );
}
