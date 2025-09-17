import { useState } from "react";

export default function Lesson({ title, steps }) {
  const [current, setCurrent] = useState(0);

  const next = () => current < steps.length - 1 && setCurrent(current + 1);
  const prev = () => current > 0 && setCurrent(current - 1);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white shadow-lg rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-red-700 text-white py-4 text-center">
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>

      {/* Nội dung mỗi step */}
      <div className="p-6 text-gray-800 leading-relaxed prose prose-lg max-w-none">
        {/* Hiển thị HTML đã chuẩn hoá hoặc JSX */}
        {steps[current].content}
      </div>

      {/* Điều hướng */}
      <div className="flex justify-between items-center p-4 bg-gray-100">
        <button
          onClick={prev}
          disabled={current === 0}
          className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md disabled:opacity-40"
        >
          Prev
        </button>
        <span className="font-medium">
          {current + 1} / {steps.length}
        </span>
        <button
          onClick={next}
          disabled={current === steps.length - 1}
          className="px-4 py-2 bg-red-600 text-white rounded-md disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
