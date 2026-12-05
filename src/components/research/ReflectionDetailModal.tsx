import React from 'react';
import { X, ArrowRight, Lightbulb, HelpCircle, Star, Layers, Calendar } from 'lucide-react';
import { ResearchMissionReflection } from '../../types/research';

interface ReflectionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  reflection: ResearchMissionReflection | null;
}

export const ReflectionDetailModal: React.FC<ReflectionDetailModalProps> = ({
  isOpen,
  onClose,
  reflection
}) => {
  if (!isOpen || !reflection) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* Header Modal */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
                Mã HS: {reflection.studentCode}
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                Nhiệm vụ: {reflection.careerName || reflection.careerId}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mt-2">
              Chi Tiết Cặp Phản Tư Nhận Thức Nghề Nghiệp
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Quan sát sự dịch chuyển nhận thức trước và sau khi thực hành tình huống mô phỏng.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* LƯU Ý SƯ PHẠM (Section XXVIII) */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          ★ <strong>Nguyên tắc nghiên cứu định tính:</strong> Không đánh giá câu trả lời là “đúng / sai” hay gán điểm số nhận thức. Mục tiêu là theo dõi cách học sinh tự tái cấu trúc hiểu biết về vai trò nghề nghiệp.
        </div>

        {/* SO SÁNH TRỰC DIỆN: TRƯỚC → SAU */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* CỘT 1: TRƯỚC TRẢI NGHIỆM */}
          <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold text-amber-800 uppercase tracking-wider block">
                1. TRƯỚC KHI TRẢI NGHIỆM
              </span>
              <p className="text-xs font-semibold text-slate-700 italic">
                “Trước khi làm nhiệm vụ, em nghĩ công việc này chủ yếu làm gì?”
              </p>
              <div className="p-4 rounded-xl bg-white border border-amber-200/60 text-xs text-slate-800 leading-relaxed min-h-[90px]">
                {reflection.before && reflection.before.trim() ? (
                  `“${reflection.before}”`
                ) : (
                  <span className="text-slate-400 italic">Học sinh chưa ghi nhận nội dung trước trải nghiệm.</span>
                )}
              </div>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Dữ liệu tiền can thiệp</span>
          </div>

          {/* CỘT 2: SAU TRẢI NGHIỆM */}
          <div className="p-5 rounded-2xl bg-teal-50/50 border border-teal-200/80 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold text-teal-800 uppercase tracking-wider block">
                2. SAU KHI TRẢI NGHIỆM
              </span>
              <p className="text-xs font-semibold text-slate-700 italic">
                “Sau khi trải nghiệm, điều gì về nghề khiến em hiểu khác đi?”
              </p>
              <div className="p-4 rounded-xl bg-white border border-teal-200/60 text-xs text-slate-800 leading-relaxed min-h-[90px]">
                {reflection.after && reflection.after.trim() ? (
                  `“${reflection.after}”`
                ) : (
                  <span className="text-slate-400 italic">Học sinh chưa ghi nhận nội dung sau trải nghiệm.</span>
                )}
              </div>
            </div>
            <span className="text-[10px] text-teal-700 font-mono font-medium">Dữ liệu hậu can thiệp</span>
          </div>
        </div>

        {/* CÁC QUAN SÁT BỔ SUNG (NẾU CÓ) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {reflection.surprisingThing && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Điều khiến em ngạc nhiên nhất:</span>
              </div>
              <p className="text-slate-600 italic">“{reflection.surprisingThing}”</p>
            </div>
          )}

          {reflection.stillWondering && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <HelpCircle className="w-4 h-4 text-sky-600" />
                <span>Điều em vẫn còn băn khoăn:</span>
              </div>
              <p className="text-slate-600 italic">“{reflection.stillWondering}”</p>
            </div>
          )}
        </div>

        {/* Footer Meta */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            {reflection.selfReportedInterest && (
              <span className="font-mono flex items-center gap-1 text-amber-600 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {reflection.selfReportedInterest}/5 sao hứng thú
              </span>
            )}
            <span className="flex items-center gap-1 font-mono">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(reflection.submittedAt).toLocaleString('vi-VN')}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-semibold cursor-pointer"
          >
            Đóng cửa sổ
          </button>
        </div>
      </div>
    </div>
  );
};
