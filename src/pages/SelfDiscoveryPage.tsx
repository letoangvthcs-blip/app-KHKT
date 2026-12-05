import React from 'react';
import { Compass, Activity, ArrowRight, CheckCircle, Sparkles, BookOpen } from 'lucide-react';
import { AppRoute } from '../types';
import { HOLLAND_GROUPS } from '../data/mockData';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface SelfDiscoveryPageProps {
  onRouteChange: (route: AppRoute) => void;
  hasCompletedHolland: boolean;
}

export const SelfDiscoveryPage: React.FC<SelfDiscoveryPageProps> = ({
  onRouteChange,
  hasCompletedHolland
}) => {
  return (
    <div className="max-w-5xl mx-auto space-y-10 py-4">
      {/* Header */}
      <div className="space-y-4">
        <DisclaimerBanner variant="prominent" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Khối 1 • Khám phá bản thân
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              KHÁM PHÁ SỞ THÍCH NGHỀ NGHIỆP
            </h1>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
              Hãy chọn mức độ em cảm thấy hứng thú với từng hoạt động. Không có đáp án đúng hoặc sai.
            </p>
            <p className="text-xs text-sky-800 font-medium mt-1">
              Kết quả chỉ phục vụ khám phá và tham khảo, không phải kết luận nghề nghiệp.
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => onRouteChange('holland-test')}
              className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-sky-600/20 flex items-center gap-2 cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              <span>{hasCompletedHolland ? 'Làm lại bài khám phá' : 'Bắt đầu bài khám phá sở thích'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 6 Nhóm RIASEC Card Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <span>6 Nhóm Sở Thích Nghề Nghiệp Đặc Trưng</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.values(HOLLAND_GROUPS).map((group) => (
            <div
              key={group.code}
              className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-xl bg-slate-100 text-slate-800 font-extrabold text-sm flex items-center justify-center font-mono">
                    {group.code}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Nhóm {group.code}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {group.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {group.summary}
                </p>

                <div className="pt-2">
                  <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                    Hoạt động quen thuộc:
                  </span>
                  <ul className="space-y-1">
                    {group.typicalActivities.map((act, i) => (
                      <li key={i} className="text-xs text-slate-600 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0"></span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1">
                {group.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gợi ý hành động tiếp theo */}
      <div className="bg-sky-50/70 border border-sky-100 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center sm:text-left">
          <h3 className="text-lg font-bold text-slate-900">
            Sẵn sàng khám phá nhóm sở thích của em?
          </h3>
          <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
            Mỗi câu hỏi chỉ mất vài giây suy nghĩ về các hoạt động đời sống học đường. Không có câu trả lời đúng hay sai!
          </p>
        </div>

        <button
          onClick={() => onRouteChange('holland-test')}
          className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-sm shadow-xs transition-colors shrink-0 flex items-center gap-2 cursor-pointer"
        >
          <span>Khám phá ngay</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
