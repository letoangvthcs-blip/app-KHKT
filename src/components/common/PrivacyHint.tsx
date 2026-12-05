import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface PrivacyHintProps {
  className?: string;
}

export const PrivacyHint: React.FC<PrivacyHintProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-1.5 text-[11px] text-slate-500 italic ${className}`}>
      <ShieldAlert className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      <span>Không nhập họ tên, số điện thoại, địa chỉ, email hoặc thông tin riêng tư.</span>
    </div>
  );
};
