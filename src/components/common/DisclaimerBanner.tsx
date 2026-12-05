import React from 'react';
import { Info } from 'lucide-react';
import { MANDATORY_DISCLAIMER_TEXT } from '../../services/careerAiSystemPrompt';

interface DisclaimerBannerProps {
  className?: string;
  variant?: 'subtle' | 'prominent' | 'card';
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  className = '',
  variant = 'subtle'
}) => {
  if (variant === 'prominent') {
    return (
      <aside aria-label="Tuyên bố tham khảo" className={`bg-amber-50/90 border border-amber-200/80 rounded-xl p-4 flex items-start gap-3 text-amber-900 shadow-xs ${className}`}>
        <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-amber-950">Nguyên tắc cốt lõi của hành trình</p>
          <p className="mt-0.5 text-amber-900 leading-relaxed font-medium">
            {MANDATORY_DISCLAIMER_TEXT}
          </p>
          <p className="text-xs text-amber-700/90 mt-1">
            Ứng dụng giúp em mở rộng góc nhìn và đặt câu hỏi gợi mở, không đưa ra quyết định hay phán đoán thay em.
          </p>
        </div>
      </aside>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`bg-sky-50/80 border border-sky-100 rounded-xl p-4 text-center ${className}`}>
        <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-sky-100 text-sky-700 mb-2">
          <Info className="w-4 h-4" />
        </div>
        <p className="text-sm font-semibold text-slate-800">
          {MANDATORY_DISCLAIMER_TEXT}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Quyền lựa chọn và định hướng luôn thuộc về chính em, cùng sự đồng hành của gia đình và thầy cô.
        </p>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-800 border border-sky-200/70 text-xs font-medium ${className}`}>
      <Info className="w-3.5 h-3.5 text-sky-600 shrink-0" />
      <span>{MANDATORY_DISCLAIMER_TEXT}</span>
    </div>
  );
};
