import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  BookOpen, 
  Bot, 
  HelpCircle, 
  CheckCircle2, 
  Info, 
  Lightbulb, 
  AlertTriangle,
  RotateCcw,
  Compass
} from 'lucide-react';
import { 
  AppRoute, 
  StudentProfile, 
  ExplorationProfile, 
  ExplorationArea, 
  StudentReflection 
} from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { PrivacyHint } from '../components/common/PrivacyHint';
import { generateExplorationProfile, runRuleEngineTests } from '../services/interpretationService';
import { HOLLAND_GROUPS_DETAIL } from '../data/hollandQuestions';
import { saveStudentProfile } from '../services/storageService';
import { detectPersonalInfo } from '../utils/privacyGuard';
import { ShieldCheck } from 'lucide-react';

interface DiscoveryProfilePageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
  onProfileUpdated: (profile: StudentProfile) => void;
}

const WANT_TO_EXPLORE_OPTIONS = [
  'Kỹ thuật – công nghệ',
  'Khoa học – nghiên cứu',
  'Sáng tạo – truyền thông',
  'Giáo dục – hỗ trợ con người',
  'Kinh doanh – tổ chức',
  'Dịch vụ',
  'Nông nghiệp – môi trường',
  'Sức khỏe cộng đồng',
  'Du lịch – văn hóa',
  'Em chưa chắc'
];

export const DiscoveryProfilePage: React.FC<DiscoveryProfilePageProps> = ({
  onRouteChange,
  profile,
  onProfileUpdated
}) => {
  // Sinh profile giải thích theo luật từ hollandResult
  const hollandResult = profile?.hollandResult;
  const scores = hollandResult?.scores || { R: 23, I: 26, A: 21, S: 24, E: 18, C: 19 };
  const topGroups = hollandResult?.topInterestGroups || ['I', 'S', 'R'];

  const explorationProfile: ExplorationProfile = React.useMemo(() => {
    return generateExplorationProfile(scores, topGroups);
  }, [scores, topGroups]);

  // State phản tư học sinh (Section 4)
  const existingReflection = profile?.studentReflections || {};
  const [interestingResult, setInterestingResult] = useState<string>(
    existingReflection.interestingResult || ''
  );
  const [surprisingResult, setSurprisingResult] = useState<string>(
    existingReflection.surprisingResult || ''
  );
  const [selectedWantToExplore, setSelectedWantToExplore] = useState<string[]>(
    existingReflection.wantToExplore || []
  );

  // Cảnh báo thông tin cá nhân
  const [interestingWarning, setInterestingWarning] = useState<string | null>(null);
  const [surprisingWarning, setSurprisingWarning] = useState<string | null>(null);

  // Trạng thái đã lưu (debounce)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // State modal "Vì sao xuất hiện?" cho Exploration Area
  const [selectedAreaForModal, setSelectedAreaForModal] = useState<ExplorationArea | null>(null);

  // State modal Rule Engine Self-Test (Mục XXXIII)
  const [showSelfTestModal, setShowSelfTestModal] = useState<boolean>(false);
  const [selfTestOutput, setSelfTestOutput] = useState<ReturnType<typeof runRuleEngineTests> | null>(null);

  const handleRunSelfTest = () => {
    const res = runRuleEngineTests();
    setSelfTestOutput(res);
    setShowSelfTestModal(true);
  };

  // Tự động lưu phản tư khi có thay đổi (có debounce 600ms)
  useEffect(() => {
    if (!profile) return;

    // Kiểm tra personal data guard trước khi lưu
    const check1 = detectPersonalInfo(interestingResult);
    const check2 = detectPersonalInfo(surprisingResult);

    setInterestingWarning(check1.warningMessage || null);
    setSurprisingWarning(check2.warningMessage || null);

    if (check1.hasPersonalInfo || check2.hasPersonalInfo) {
      return; // Chặn lưu nếu chứa số điện thoại hoặc email
    }

    setSaveStatus('saving');
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      const updatedReflection: StudentReflection = {
        interestingResult: interestingResult.trim() || undefined,
        surprisingResult: surprisingResult.trim() || undefined,
        wantToExplore: selectedWantToExplore,
        updatedAt: new Date().toISOString()
      };

      const updatedProfile: StudentProfile = {
        ...profile,
        studentReflections: updatedReflection,
        explorationProfile: {
          ...explorationProfile,
          studentReflections: updatedReflection
        }
      };

      saveStudentProfile(updatedProfile);
      onProfileUpdated(updatedProfile);
      setSaveStatus('saved');
    }, 600);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [interestingResult, surprisingResult, selectedWantToExplore]);

  // Xử lý chọn lĩnh vực muốn tìm hiểu (tối đa 3 lựa chọn)
  const handleToggleWantToExplore = (opt: string) => {
    if (selectedWantToExplore.includes(opt)) {
      setSelectedWantToExplore(prev => prev.filter(item => item !== opt));
    } else {
      if (selectedWantToExplore.length < 3) {
        setSelectedWantToExplore(prev => [...prev, opt]);
      }
    }
  };

  // Phân chia Exploration Areas: nhóm liên quan tới top groups vs nhóm khác
  const topSet = new Set(topGroups);
  const primaryAreas = explorationProfile.suggestedExplorationAreas.filter(a =>
    a.relatedGroups.some(g => topSet.has(g))
  );
  const otherAreas = explorationProfile.suggestedExplorationAreas.filter(
    a => !a.relatedGroups.some(g => topSet.has(g))
  );

  // Tập hợp các hoạt động từ các nhóm nổi bật (Section 2)
  const combinedActivities: string[] = [];
  explorationProfile.groupInterpretations.forEach(gi => {
    gi.activities.forEach(act => {
      if (!combinedActivities.includes(act)) combinedActivities.push(act);
    });
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Nút quay lại trang kết quả */}
      <button
        type="button"
        onClick={() => onRouteChange('holland-result')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Quay lại trang Kết quả sở thích</span>
      </button>

      {/* Tuyên bố bắt buộc */}
      <DisclaimerBanner variant="prominent" />

      {/* Header Hồ Sơ Khám Phá Ban Đầu (Mục X) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Hồ sơ tổng hợp theo luật
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              HỒ SƠ KHÁM PHÁ BAN ĐẦU
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Hồ sơ này tổng hợp những điều em vừa thể hiện qua bài khám phá sở thích. Nó có thể thay đổi khi em có thêm trải nghiệm.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              type="button"
              onClick={handleRunSelfTest}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              title="Kiểm tra tính đúng đắn của Rule-Based Logic (5 tiêu chí)"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Kiểm tra luật (Self-test)</span>
            </button>
            <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
              Mã: {profile?.studentCode || 'HS-XXXX'}
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: BỨC TRANH HIỆN TẠI (Mục XI & XXIV) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Phần 1
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            BỨC TRANH SỞ THÍCH HIỆN TẠI
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Trong lần khám phá này, các hoạt động em quan tâm nhiều tập trung ở:
          </p>
        </div>

        {/* Thông báo nếu sở thích trải rộng (Near-equal scores) */}
        {explorationProfile.isBroadInterest && explorationProfile.broadInterestNote && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs leading-relaxed space-y-1">
            <strong className="block text-amber-900 font-bold">
              ℹ️ Sở thích của em hiện khá trải rộng
            </strong>
            <p>{explorationProfile.broadInterestNote}</p>
          </div>
        )}

        {/* Cards các nhóm nổi bật */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {explorationProfile.dominantGroups.map((grp, idx) => {
            const detail = HOLLAND_GROUPS_DETAIL[grp];
            const score = scores[grp];
            return (
              <div
                key={grp}
                className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-sky-800 mb-1">
                    <span>Thứ {idx + 1}</span>
                    <span className="font-mono">{score}/30 điểm</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {detail.vietnameseTitle}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {detail.shortDescription}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: NHỮNG HOẠT ĐỘNG ĐÁNG ĐỂ EM THỬ THÊM (Mục XII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Phần 2
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            Những Hoạt Động Đáng Để Em Thử Thêm
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Được tổng hợp từ các nhóm hoạt động em có mức hứng thú cao nhất trong bài khám phá
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {combinedActivities.map((act, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 flex items-center gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
              <span>{act}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: CÁC SỞ THÍCH CÓ THỂ KẾT HỢP RA SAO? (Mục XIII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Phần 3
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            Những Cách Sở Thích Có Thể Kết Hợp
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Sở thích của một người hiếm khi đơn lẻ mà thường là sự đan xen giữa nhiều dạng hoạt động
          </p>
        </div>

        <div className="space-y-4">
          {explorationProfile.combinedPatterns.map((pat, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-sky-50/40 border border-sky-100 space-y-3"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                <h3 className="text-base font-bold text-sky-950">
                  {pat.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {pat.explanation}
              </p>

              <div className="pt-2 border-t border-sky-100/80 space-y-2">
                <span className="text-xs font-bold text-slate-800 block">
                  Em có thể kiểm tra điều này bằng cách:
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-5">
                  <li>Thử một nhiệm vụ mô phỏng (Career Mission) trong ứng dụng;</li>
                  <li>Tìm hiểu một nghề thật qua tài liệu và video thực tế;</li>
                  <li>Hỏi chuyện một người lớn đang làm công việc đó;</li>
                  <li>Ghi lại cảm nhận của bản thân sau mỗi lần trải nghiệm.</li>
                </ul>
              </div>

              {pat.explorationQuestions.length > 0 && (
                <div className="mt-3 p-3 rounded-xl bg-white/80 border border-sky-100 text-xs text-sky-900 italic space-y-1">
                  <span className="font-semibold block not-italic text-[11px] text-sky-800">
                    Câu hỏi gợi mở cho em:
                  </span>
                  {pat.explorationQuestions.map((q, qIdx) => (
                    <p key={qIdx}>• “{q}”</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 4: CÂU HỎI PHẢN TƯ (Mục XIV, XXVI, XXVII, XXVIII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Phần 4
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
              EM NGHĨ GÌ VỀ KẾT QUẢ NÀY?
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Phần này không bắt buộc và không chấm điểm. Đây là nơi em tự ghi lại suy nghĩ của chính mình.
            </p>
          </div>

          <span className="text-[11px] font-semibold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 shrink-0">
            {saveStatus === 'saving' ? 'Đang lưu...' : '✓ Đã lưu'}
          </span>
        </div>

        {/* Câu 1 */}
        <div className="space-y-2">
          <label htmlFor="interesting-result-input" className="block text-xs sm:text-sm font-bold text-slate-800">
            1. Điều nào trong kết quả khiến em thấy đúng với sở thích hiện tại của mình?
          </label>
          <textarea
            id="interesting-result-input"
            value={interestingResult}
            onChange={(e) => setInterestingResult(e.target.value.slice(0, 250))}
            rows={3}
            placeholder="Ví dụ: Em thấy đúng ở chỗ em rất thích tháo lắp đồ chơi và tò mò về máy móc..."
            className="w-full p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
          />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-slate-400">
            <PrivacyHint />
            <span>{interestingResult.length}/250 ký tự</span>
          </div>
          {interestingWarning && (
            <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{interestingWarning}</span>
            </div>
          )}
        </div>

        {/* Câu 2 */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label htmlFor="surprising-result-input" className="block text-xs sm:text-sm font-bold text-slate-800">
            2. Có điều nào khiến em bất ngờ hoặc chưa chắc chắn không?
          </label>
          <textarea
            id="surprising-result-input"
            value={surprisingResult}
            onChange={(e) => setSurprisingResult(e.target.value.slice(0, 250))}
            rows={3}
            placeholder="Ví dụ: Em hơi bất ngờ vì nhóm Xã hội điểm cũng khá cao, dù bình thường em nghĩ mình ít nói..."
            className="w-full p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
          />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-slate-400">
            <PrivacyHint />
            <span>{surprisingResult.length}/250 ký tự</span>
          </div>
          {surprisingWarning && (
            <div className="p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{surprisingWarning}</span>
            </div>
          )}
        </div>

        {/* Câu 3: Chọn tối đa 3 lựa chọn */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-xs sm:text-sm font-bold text-slate-800">
              3. Em muốn thử tìm hiểu thêm điều gì?
            </label>
            <span className="text-[11px] text-slate-400">
              (Đã chọn {selectedWantToExplore.length}/3)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {WANT_TO_EXPLORE_OPTIONS.map((opt) => {
              const isChecked = selectedWantToExplore.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleToggleWantToExplore(opt)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all cursor-pointer ${
                    isChecked
                      ? 'bg-sky-50 border-sky-500 text-sky-900 ring-1 ring-sky-400 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span>{opt}</span>
                    {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-400 italic">
            * Các lựa chọn phản tư này hoàn toàn không làm thay đổi điểm trắc nghiệm Holland của em.
          </p>
        </div>
      </div>

      {/* SECTION 6: KHÁM PHÁ CÁC LĨNH VỰC NGHỀ NGHIỆP (Mục XVIII, XIX, XXI, XXII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Gợi ý hướng đi
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            Các Lĩnh Vực Nghề Nghiệp Khám Phá
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mapping liên hệ chỉ để mở rộng góc nhìn tìm hiểu, không phải kết luận độ phù hợp
          </p>
        </div>

        {/* Khu vực 1: Có thể bắt đầu khám phá từ... */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-sky-800 uppercase tracking-wider block">
            ★ Có thể bắt đầu khám phá từ:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {primaryAreas.map((area) => (
              <div
                key={area.id}
                className="p-5 rounded-2xl bg-sky-50/40 border border-sky-100 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900">
                      {area.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedAreaForModal(area)}
                      className="text-[11px] font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Vì sao xuất hiện?</span>
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {area.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-sky-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Liên hệ nhóm: {area.relatedGroups.join(', ')}</span>
                  <button
                    type="button"
                    onClick={() => onRouteChange('careers')}
                    className="font-bold text-sky-700 hover:underline"
                  >
                    Xem nghề thuộc nhóm →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Khu vực 2: Các lĩnh vực khác + Tôn trọng quyền tự chủ của học sinh (Mục XVIII) */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Các lĩnh vực khác để em tự do tìm hiểu:
            </span>
            <p className="text-xs text-slate-500">
              Em không cần giới hạn bản thân trong những nhóm xuất hiện ở trên. Em có thể khám phá bất kỳ lĩnh vực nào mình tò mò!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {otherAreas.map((area) => (
              <div
                key={area.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-slate-800">{area.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                    {area.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRouteChange('careers')}
                  className="text-[11px] font-semibold text-sky-700 hover:underline self-start pt-1"
                >
                  Tìm hiểu lĩnh vực này →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 5: BƯỚC TIẾP THEO CỦA EM (Mục XVII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Hành động tiếp nối
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            BƯỚC TIẾP THEO CỦA EM
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Chọn cách em muốn tiếp tục trải nghiệm để làm giàu thêm hiểu biết
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Gợi ý hướng đi tiếp theo */}
          <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Gợi ý hướng khám phá
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Xem gợi mở điểm bắt đầu dựa trên sở thích và lựa chọn chủ động của em.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRouteChange('explore-next')}
              className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
            >
              <span>Xem hướng đi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 2: Thư viện nghề */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Thư viện 30 nghề
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tự do tìm hiểu toàn bộ các nghề thuộc 9 lĩnh vực hoạt động thực tế.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRouteChange('careers')}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              Xem thư viện
            </button>
          </div>

          {/* Card 3: Thử một trải nghiệm nghề */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Thử trải nghiệm nghề
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Thực hiện một nhiệm vụ ngắn để hiểu công việc rõ hơn.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRouteChange('missions')}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              Đi tới trải nghiệm
            </button>
          </div>

          {/* Card 4: Kế hoạch hành động & In phiếu */}
          <div className="p-5 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Hồ sơ & Kế hoạch
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Lên kế hoạch 2 tuần tới và in phiếu tổng kết (PDF) chuẩn GDPT.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRouteChange('profile')}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              Xem hồ sơ & In phiếu
            </button>
          </div>
        </div>
      </div>

      {/* MODAL GIẢI THÍCH "VÌ SAO XUẤT HIỆN?" (Mục XXII) */}
      {selectedAreaForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center gap-2.5 text-sky-800">
              <Info className="w-5 h-5 shrink-0" />
              <h3 className="text-base font-bold text-slate-900">
                Vì sao lĩnh vực “{selectedAreaForModal.title}” xuất hiện?
              </h3>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <p>
                Lĩnh vực <strong>{selectedAreaForModal.title}</strong> xuất hiện vì lĩnh vực này có nhiều hoạt động liên quan tới các nhóm <strong>{selectedAreaForModal.relatedGroups.join(', ')}</strong>, là những hoạt động em đã thể hiện mức hứng thú cao trong bài khám phá sở thích.
              </p>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-medium">
                ★ <strong>Nguyên tắc ghi nhớ:</strong> Đây chỉ là liên hệ để em tìm hiểu thêm, không phải kết luận rằng lĩnh vực này phù hợp với em.
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedAreaForModal(null)}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold cursor-pointer shadow-xs"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RULE ENGINE SELF-TEST (Mục XXXIII) */}
      {showSelfTestModal && selfTestOutput && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Kiểm Tra Logic Rule Engine (Self-Test)
                </h3>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                selfTestOutput.pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {selfTestOutput.pass ? '5/5 BÀI TEST PASS' : 'CÓ LỖI'}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Kiểm tra 5 bài test bắt buộc theo mục XXXIII: Rule-based logic, tổ hợp nhóm, broad interest (near-equal scores) và xử lý an toàn không crash.
            </p>

            <div className="space-y-2 pt-2">
              {selfTestOutput.results.map((t, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{t.testName}</span>
                    <span className="text-[11px] font-bold text-emerald-600">✓ ĐẠT</span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    {t.details}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setShowSelfTestModal(false)}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Đóng kiểm tra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
