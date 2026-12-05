import React from 'react';
import { Compass, ShieldCheck, HeartHandshake, Database } from 'lucide-react';
import { AppRoute } from '../../types';
import { MANDATORY_DISCLAIMER_TEXT } from '../../services/careerAiSystemPrompt';

interface FooterProps {
  onRouteChange: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onRouteChange }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Cột 1: Thông tin dự án */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-base tracking-tight text-white">
                KHÁM PHÁ NGHỀ NGHIỆP
              </span>
            </div>
            <p className="text-sm font-medium text-sky-300">
              Trải nghiệm để hiểu mình
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ứng dụng hỗ trợ hoạt động giáo dục hướng nghiệp dành cho học sinh THCS (lớp 9). Giúp học sinh hiểu mình qua trải nghiệm thực tế và tự chủ định hướng tương lai.
            </p>
          </div>

          {/* Cột 2: Tuyên bố bắt buộc & Triết lý an toàn */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Cam kết đạo đức & An toàn</span>
            </div>
            
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-amber-200/90 leading-relaxed font-medium">
              ★ {MANDATORY_DISCLAIMER_TEXT}
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Không thu thập dữ liệu định danh cá nhân • Không phán đoán năng lực hay chỉ số IQ • Không thay thế vai trò của gia đình và nhà trường.
            </p>
          </div>

          {/* Cột 3: Dành cho Nhà trường & Nghiên cứu */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <HeartHandshake className="w-4 h-4 text-sky-400" />
              <span>Dành cho Giáo viên & Nghiên cứu</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dự án phục vụ nghiên cứu khoa học kỹ thuật giáo dục về tác động của trải nghiệm mô phỏng đối với nhận thức nghề nghiệp học sinh.
            </p>
            <div>
              <button
                onClick={() => onRouteChange('research')}
                className="inline-flex items-center gap-2 text-xs text-sky-400 hover:text-sky-300 font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
              >
                <Database className="w-3.5 h-3.5" />
                <span>Dashboard Nghiên cứu KHKT (/research)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dòng bản quyền & bảo vệ */}
        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            © {new Date().getFullYear()} Khám Phá Nghề Nghiệp – Dự án nghiên cứu ứng dụng công nghệ giáo dục THCS.
          </span>
          <span className="text-[11px] text-slate-400">
            Dữ liệu bảo mật theo mã HS-XXXX ẩn danh trên trình duyệt
          </span>
        </div>
      </div>
    </footer>
  );
};
