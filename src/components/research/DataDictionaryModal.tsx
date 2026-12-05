import React from 'react';
import { X, BookOpen, Download, ShieldCheck } from 'lucide-react';
import { RESEARCH_DATA_DICTIONARY, exportDataDictionaryCsv } from '../../services/researchExportService';

interface DataDictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataDictionaryModal: React.FC<DataDictionaryModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* Header Modal */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                Chuẩn hóa nghiên cứu khoa học
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mt-2">
              Bảng Mô Tả Biến Dữ Liệu Nghiên Cứu (Data Dictionary)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Định nghĩa chuẩn hóa toàn bộ các trường biến định lượng và định tính phục vụ đề tài nghiên cứu giáo dục hướng nghiệp.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportDataDictionaryCsv}
              className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Tải file CSV</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Khẳng định bắt buộc về không có biến careerFit (Section L) */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-slate-900">Cam kết chuẩn mực học thuật (Section L):</p>
            <p>
              • Điểm <strong>R, I, A, S, E, C</strong> là điểm thô (raw score) từ 6 đến 30 qua bảng hỏi Likert.<br />
              • <strong>selfReportedInterest</strong> là mức muốn tiếp tục khám phá do học sinh tự báo cáo (1–5 sao).<br />
              • <strong>before / after</strong> là dữ liệu định tính nguyên văn bản.<br />
              • <strong>Tuyệt đối KHÔNG có biến:</strong> <code>careerFit</code>, <code>abilityScore</code> hay <code>rank</code>.
            </p>
          </div>
        </div>

        {/* Bảng biến chi tiết */}
        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-700 bg-slate-50 font-bold">
                <th className="py-3 px-3">Tên biến (Variable)</th>
                <th className="py-3 px-3">Nhãn hiển thị</th>
                <th className="py-3 px-3">Kiểu dữ liệu</th>
                <th className="py-3 px-3">Ý nghĩa sư phạm & Nghiên cứu</th>
                <th className="py-3 px-3">Giá trị cho phép</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RESEARCH_DATA_DICTIONARY.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-mono font-bold text-indigo-700 whitespace-nowrap">
                    {item.variableName}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap">
                    {item.label}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-500 text-[11px] whitespace-nowrap">
                    {item.type}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 leading-relaxed min-w-[200px]">
                    {item.meaning}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 font-mono text-[11px] leading-relaxed">
                    {item.allowedValues}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold cursor-pointer"
          >
            Đóng bảng mô tả
          </button>
        </div>
      </div>
    </div>
  );
};
