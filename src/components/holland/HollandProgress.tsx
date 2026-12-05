import React from 'react';

interface HollandProgressProps {
  currentSection: number; // 1 -> 6
  totalSections: number;  // 6
  answeredCount: number;  // 0 -> 36
  totalQuestions: number; // 36
}

export const HollandProgress: React.FC<HollandProgressProps> = ({
  currentSection,
  totalSections,
  answeredCount,
  totalQuestions
}) => {
  const percentage = Math.round((answeredCount / totalQuestions) * 100);

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 font-bold border border-sky-100">
            Phần {currentSection}/{totalSections}
          </span>
          <span className="font-semibold text-slate-700">
            Đã chọn: <strong className="text-slate-900">{answeredCount}</strong>/{totalQuestions} câu
          </span>
        </div>

        <div className="text-slate-500 font-medium">
          Tiến độ hoàn thành: <span className="font-bold text-sky-700">{percentage}%</span>
        </div>
      </div>

      {/* Thanh tiến trình */}
      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
        <div
          className="bg-gradient-to-r from-sky-500 to-indigo-600 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      {/* 6 mốc đánh dấu phần */}
      <div className="grid grid-cols-6 gap-1 text-[11px] text-center font-semibold pt-1">
        {Array.from({ length: totalSections }).map((_, idx) => {
          const sectionNum = idx + 1;
          const isCurrent = sectionNum === currentSection;
          const isDone = sectionNum < currentSection;
          return (
            <div
              key={idx}
              className={`py-1 rounded-md transition-colors ${
                isCurrent
                  ? 'bg-sky-100/80 text-sky-900 font-bold ring-1 ring-sky-300'
                  : isDone
                  ? 'bg-slate-100 text-slate-600'
                  : 'text-slate-400'
              }`}
            >
              P{sectionNum}
            </div>
          );
        })}
      </div>
    </div>
  );
};
