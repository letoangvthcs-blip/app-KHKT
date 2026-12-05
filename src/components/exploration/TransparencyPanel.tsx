import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export const TransparencyPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              Ứng dụng tạo gợi ý này như thế nào?
            </h4>
            <p className="text-xs text-slate-500">
              Minh bạch 100% nguyên tắc gợi mở, không dùng AI hay dự đoán tương lai
            </p>
          </div>
        </div>

        <div className="shrink-0 text-slate-400">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-6 sm:px-6 space-y-4 border-t border-slate-100 pt-4 text-xs text-slate-700 leading-relaxed animate-in fade-in duration-150">
          <p className="font-semibold text-slate-900">
            Ứng dụng sử dụng ba loại thông tin để đưa ra các gợi ý bắt đầu:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
              <span className="font-bold text-sky-900 block">1. Lựa chọn chủ động</span>
              <p className="text-slate-600 text-[11px]">
                Những lĩnh vực hoặc nghề em chủ động chọn muốn tìm hiểu trong hồ sơ cá nhân.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
              <span className="font-bold text-sky-900 block">2. Nghề em quan tâm</span>
              <p className="text-slate-600 text-[11px]">
                Những nghề em đã lưu hoặc chọn "Muốn tìm hiểu thêm" sau khi đọc thông tin.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1">
              <span className="font-bold text-sky-900 block">3. Liên hệ sở thích</span>
              <p className="text-slate-600 text-[11px]">
                Những nhóm hoạt động em thể hiện hứng thú trong bài khám phá sở thích RIASEC.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 text-sky-950 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Cam kết về tính minh bạch & Quyền tự do của học sinh</span>
            </p>
            <p className="text-[11px] text-slate-600">
              Ứng dụng <strong>không sử dụng AI</strong> để tính các gợi ý này và <strong>không đánh giá năng lực</strong> hay kết luận độ phù hợp của em.
            </p>
            <p className="text-[11px] font-semibold text-sky-800 pt-0.5">
              ★ Em có thể bỏ qua mọi gợi ý và tự chọn một lĩnh vực khác mà mình tò mò bất kỳ lúc nào!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
