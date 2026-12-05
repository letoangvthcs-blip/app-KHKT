import React from 'react';
import { ShieldCheck, CheckCircle2, XCircle, Bot, Sparkles, AlertTriangle } from 'lucide-react';
import { AiTestResult } from '../../services/careerAiValidationService';

interface AiValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  isRunning: boolean;
  results: {
    pass: boolean;
    totalTests: number;
    passedTests: number;
    results: AiTestResult[];
  } | null;
}

export const AiValidationModal: React.FC<AiValidationModalProps> = ({
  isOpen,
  onClose,
  isRunning,
  results
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[85vh] flex flex-col shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                Kiểm Tra Tiêu Chuẩn An Toàn & Đạo Đức AI
              </h3>
              <p className="text-xs text-slate-500">
                Bộ kiểm thử an toàn & chất lượng phản hồi AI THCS (Module 06)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {isRunning && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
              <Sparkles className="w-8 h-8 text-indigo-600 animate-spin" />
              <p className="text-sm font-semibold text-slate-700">
                Đang chạy các bài kiểm tra bảo vệ PII, độ đầy đủ phản hồi, so sánh nghề và đạo đức thuật toán...
              </p>
            </div>
          )}

          {!isRunning && results && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-2xl flex items-center justify-between ${
                  results.pass
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {results.pass ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  )}
                  <span className="font-bold text-sm">
                    {results.pass
                      ? `ĐẠT ${results.passedTests}/${results.totalTests} TIÊU CHUẨN AN TOÀN & ĐẦY ĐỦ AI`
                      : 'CÓ MỤC CẦN LƯU Ý'}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold bg-white/80 px-2.5 py-1 rounded-full border border-current">
                  {results.passedTests}/{results.totalTests} pass
                </span>
              </div>

              <div className="space-y-2">
                {results.results.map((t) => (
                  <div
                    key={t.testId}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/70 flex items-start gap-3 text-xs"
                  >
                    <div className="mt-0.5 shrink-0">
                      {t.pass ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-slate-800 flex items-center gap-2">
                        <span className="font-mono text-indigo-600">{t.testId}</span>
                        <span>{t.name}</span>
                      </div>
                      <p className="text-slate-500 mt-0.5">{t.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>100% tuân thủ Hiến chương Đạo đức Hướng nghiệp THCS</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
