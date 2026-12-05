import React from 'react';
import { Check } from 'lucide-react';
import { HollandQuestion } from '../../types';
import { HOLLAND_SCALE_OPTIONS } from '../../data/hollandQuestions';

interface HollandQuestionCardProps {
  question: HollandQuestion;
  displayIndex: number; // 1 -> 36
  selectedValue: number | undefined;
  onSelect: (value: 1 | 2 | 3 | 4 | 5) => void;
  isUnansweredHighlight?: boolean;
}

export const HollandQuestionCard: React.FC<HollandQuestionCardProps> = ({
  question,
  displayIndex,
  selectedValue,
  onSelect,
  isUnansweredHighlight = false
}) => {
  return (
    <div
      id={`question-card-${question.id}`}
      className={`bg-white rounded-2xl p-5 sm:p-6 border transition-all ${
        isUnansweredHighlight
          ? 'border-rose-300 ring-2 ring-rose-200/80 bg-rose-50/20'
          : selectedValue
          ? 'border-slate-200 shadow-xs'
          : 'border-slate-200/80'
      }`}
    >
      {/* Tiêu đề & Nội dung câu hỏi */}
      <div className="flex items-start gap-3 mb-4">
        <span className="w-7 h-7 rounded-lg bg-sky-50 text-sky-800 font-bold text-xs flex items-center justify-center shrink-0 border border-sky-100 font-mono mt-0.5">
          {displayIndex}
        </span>
        <div className="flex-1">
          <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
            {question.text}
          </p>
          <span className="text-[11px] text-slate-400 mt-0.5 block">
            Chọn mức độ em cảm thấy hứng thú với hoạt động này
          </span>
        </div>
      </div>

      {/* 5 Nút lựa chọn trực quan */}
      <div
        role="radiogroup"
        aria-label={`Câu hỏi ${displayIndex}: ${question.text}`}
        className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1"
      >
        {HOLLAND_SCALE_OPTIONS.map((opt) => {
          const isSelected = selectedValue === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(opt.value)}
              className={`p-3 rounded-xl border text-left sm:text-center transition-all flex sm:flex-col items-center justify-between sm:justify-center gap-1.5 cursor-pointer select-none ${
                isSelected
                  ? 'bg-sky-50 border-sky-500 text-sky-900 ring-2 ring-sky-400/30 font-bold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              {/* Vòng tròn số điểm hoặc check */}
              <div className="flex items-center gap-2 sm:gap-0">
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isSelected ? <Check className="w-3 h-3 stroke-[3]" /> : opt.value}
                </span>

                {/* Nhãn mức độ */}
                <span className="text-xs block font-semibold sm:mt-1">
                  {opt.label}
                </span>
              </div>

              {/* Giải thích ngắn gọn trên mobile */}
              <span className="text-[10px] text-slate-400 font-normal sm:hidden text-right">
                {opt.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
