import React, { useState } from 'react';
import { 
  ArrowRight, 
  RotateCcw, 
  Layers, 
  HelpCircle, 
  Sparkles, 
  Info,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';
import { AppRoute, StudentProfile, HollandCategory } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { HOLLAND_GROUPS_DETAIL } from '../data/hollandQuestions';
import { HollandChart } from '../components/holland/HollandChart';
import { determineTopInterestGroupsWithTieHandling } from '../services/scoringService';

interface HollandResultPageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
}

export const HollandResultPage: React.FC<HollandResultPageProps> = ({
  onRouteChange,
  profile
}) => {
  const [showRetakeConfirm, setShowRetakeConfirm] = useState<boolean>(false);

  // Lấy kết quả từ profile hoặc fallback an toàn
  const result = profile?.hollandResult;
  const scores = result?.scores || { R: 23, I: 26, A: 21, S: 24, E: 18, C: 19 };

  // Xử lý tie handling minh bạch theo mục XVI
  const { topGroups, tiedNote } = determineTopInterestGroupsWithTieHandling(scores);

  const scrollToAllGroups = () => {
    const el = document.getElementById('all-6-groups-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRetakeConfirm = () => {
    setShowRetakeConfirm(false);
    onRouteChange('holland-test');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Tuyên bố bắt buộc (Mục XXVII) */}
      <DisclaimerBanner variant="prominent" />

      {/* Header trang kết quả (Mục XIII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Khối 1 • Khám phá bản thân
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              KẾT QUẢ KHÁM PHÁ SỞ THÍCH
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 italic leading-relaxed">
              “Đây là bức ảnh chụp sở thích của em tại thời điểm hiện tại. Sở thích có thể thay đổi khi em có thêm trải nghiệm.”
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowRetakeConfirm(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-sky-600" />
            <span>Làm lại bài khám phá</span>
          </button>
        </div>

        {/* Microcopy quan trọng (Mục XXIX) */}
        <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-100 text-xs text-sky-950 leading-relaxed font-medium">
          ℹ️ <strong>Hiểu đúng về điểm số:</strong> Điểm cao hơn chỉ cho thấy hiện tại em lựa chọn nhiều hoạt động thuộc nhóm đó hơn. Điểm này không đo năng lực và không dự đoán nghề nghiệp tương lai.
        </div>
      </div>

      {/* TOP GROUPS (Mục XV & XVI: 3 nhóm hoạt động em đang quan tâm nhiều) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Kết quả phân tích sở thích
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            {topGroups.length === 3 ? '3 nhóm hoạt động em đang quan tâm nhiều' : `${topGroups.length} nhóm hoạt động em đang quan tâm nhiều`}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Dựa trên tổng điểm của các hoạt động em cảm thấy hào hứng trong bài trắc nghiệm
          </p>
        </div>

        {/* Chú thích nếu có điểm hòa (Tie Note) */}
        {tiedNote && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{tiedNote}</span>
          </div>
        )}

        {/* Danh sách các nhóm top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topGroups.map((cat, idx) => {
            const detail = HOLLAND_GROUPS_DETAIL[cat];
            const score = scores[cat];
            const rankLabel = idx === 0 ? 'Nhóm nổi bật nhất' : idx === 1 ? 'Nhóm thứ hai' : idx === 2 ? 'Nhóm thứ ba' : 'Đồng điểm vị trí 3';

            return (
              <div
                key={cat}
                className="bg-slate-50/70 rounded-2xl p-5 border border-slate-200 hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-sky-800 bg-sky-100/80 px-2.5 py-0.5 rounded-md">
                      {rankLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {idx + 1}. {detail.vietnameseTitle}
                    </h3>
                    <div className="text-sm font-mono font-bold text-sky-700 mt-1">
                      {score}/30 điểm
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {detail.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 text-[11px] text-slate-500 italic">
                  Không áp đặt nghề • Đây là tín hiệu để bắt đầu khám phá
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Xem Hồ Sơ Khám Phá Ban Đầu (Mục X) */}
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-sky-950 block">
              Khám phá sâu hơn về ý nghĩa của các nhóm hoạt động này
            </span>
            <p className="text-xs text-sky-800">
              Xem cách các sở thích kết hợp, những hoạt động gợi ý nên thử và ghi lại cảm nhận của em.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRouteChange('discovery-profile')}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>XEM HỒ SƠ KHÁM PHÁ CỦA EM</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BIỂU ĐỒ 6 NHÓM RIASEC (Mục XIV) */}
      <HollandChart scores={scores} />

      {/* CHI TIẾT 6 NHÓM HOẠT ĐỘNG (Mục XVII) */}
      <div id="all-6-groups-details" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Tìm hiểu chi tiết
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            Ý Nghĩa Của 6 Nhóm Hoạt Động Nghề Nghiệp
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mỗi nhóm phản ánh các dạng hoạt động đặc thù. Học sinh có thể có hứng thú ở nhiều nhóm khác nhau cùng lúc.
          </p>
        </div>

        <div className="space-y-4">
          {(['R', 'I', 'A', 'S', 'E', 'C'] as HollandCategory[]).map((cat) => {
            const detail = HOLLAND_GROUPS_DETAIL[cat];
            const isTop = topGroups.includes(cat);

            return (
              <div
                key={cat}
                className={`p-5 rounded-2xl border transition-all ${
                  isTop
                    ? 'bg-sky-50/30 border-sky-200 ring-1 ring-sky-200/50'
                    : 'bg-white border-slate-200/80'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 font-mono font-extrabold text-slate-800 text-xs flex items-center justify-center">
                      {cat}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      {detail.vietnameseTitle}
                    </h3>
                  </div>

                  {isTop && (
                    <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-md self-start sm:self-auto">
                      ✓ Đang quan tâm nhiều ({scores[cat]}/30đ)
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-xs text-slate-600 leading-relaxed pt-1">
                  <p>
                    <strong className="text-slate-800">Nhóm này gồm những hoạt động như:</strong> {detail.activitiesDescription}
                  </p>
                  <p className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-slate-700">
                    <strong className="text-sky-800">Em có thể tiếp tục khám phá bằng:</strong> {detail.explorationAdvice}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LIÊN KẾT SANG KHÁM PHÁ NGHỀ (Mục XVIII) */}
      <div className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg shadow-sky-600/20">
        <div className="space-y-1.5 text-center sm:text-left">
          <h3 className="text-lg sm:text-xl font-bold">
            Tiếp tục tìm hiểu thế giới nghề nghiệp thực tế
          </h3>
          <p className="text-xs sm:text-sm text-sky-100 max-w-xl leading-relaxed">
            Em có thể bắt đầu với những nghề liên quan tới các nhóm hoạt động mình quan tâm, hoặc tự do thử sức với bất kỳ nghề nào em tò mò!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={scrollToAllGroups}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer border border-white/20"
          >
            XEM CHI TIẾT 6 NHÓM
          </button>

          <button
            type="button"
            onClick={() => onRouteChange('careers')}
            className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 text-sky-900 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-sky-600" />
            <span>KHÁM PHÁ NHÓM NGHỀ</span>
            <ArrowRight className="w-4 h-4 text-sky-600" />
          </button>
        </div>
      </div>

      {/* MODAL XÁC NHẬN LÀM LẠI TRẮC NGHIỆM (Mục XX) */}
      {showRetakeConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              <RotateCcw className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">
                Em muốn làm lại bài khám phá sở thích?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sở thích có thể thay đổi theo trải nghiệm. Kết quả mới sẽ thay thế kết quả đang hiển thị trên hồ sơ của em.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowRetakeConfirm(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleRetakeConfirm}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
              >
                Làm lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
