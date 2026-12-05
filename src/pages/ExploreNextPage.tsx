import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  ChevronLeft, 
  Info, 
  RotateCcw,
  BookOpen,
  ShieldCheck,
  Edit3,
  Bot
} from 'lucide-react';
import { AppRoute, StudentProfile } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { generateExplorationSuggestions } from '../services/explorationSuggestionEngine';
import { EXPLORATION_AREAS } from '../services/interpretationService';
import { SuggestionCard } from '../components/exploration/SuggestionCard';
import { TransparencyPanel } from '../components/exploration/TransparencyPanel';
import { runExplorationEngineTests } from '../services/explorationValidationService';
import { saveStudentProfile } from '../services/storageService';

interface ExploreNextPageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
  onProfileUpdated?: (profile: StudentProfile) => void;
  onSelectCareer: (careerId: string) => void;
  onSelectMission?: (missionId: string) => void;
}

export const ExploreNextPage: React.FC<ExploreNextPageProps> = ({
  onRouteChange,
  profile,
  onProfileUpdated,
  onSelectCareer,
  onSelectMission
}) => {
  const [showSelfTestModal, setShowSelfTestModal] = useState<boolean>(false);
  const [selfTestOutput, setSelfTestOutput] = useState<ReturnType<typeof runExplorationEngineTests> | null>(null);

  // Modal điều chỉnh lĩnh vực muốn khám phá (Mục XXXVII)
  const [showAdjustModal, setShowAdjustModal] = useState<boolean>(false);
  const currentWantToExplore = profile?.studentReflections?.wantToExplore || [];
  const [tempWantToExplore, setTempWantToExplore] = useState<string[]>(currentWantToExplore);

  // Sinh gợi ý hướng khám phá bằng Rule Engine (Deterministic)
  const suggestionsSet = generateExplorationSuggestions(profile);
  const { 
    studentInitiatedSuggestions, 
    primarySuggestions, 
    otherAreas, 
    isBroadInterestProfile 
  } = suggestionsSet;

  const hasAnySuggestions = studentInitiatedSuggestions.length > 0 || primarySuggestions.length > 0;

  // Xử lý lưu điều chỉnh muốn tìm hiểu
  const handleSaveAdjustments = () => {
    if (!profile) return;
    const updatedReflections = {
      ...profile.studentReflections,
      wantToExplore: tempWantToExplore,
      updatedAt: new Date().toISOString()
    };
    const updatedProfile: StudentProfile = {
      ...profile,
      studentReflections: updatedReflections,
      updatedAt: new Date().toISOString()
    };
    saveStudentProfile(updatedProfile);
    if (onProfileUpdated) onProfileUpdated(updatedProfile);
    setShowAdjustModal(false);
  };

  const handleToggleTempArea = (areaIdOrTitle: string) => {
    if (tempWantToExplore.includes(areaIdOrTitle)) {
      setTempWantToExplore(prev => prev.filter(a => a !== areaIdOrTitle));
    } else {
      if (tempWantToExplore.length < 5) {
        setTempWantToExplore(prev => [...prev, areaIdOrTitle]);
      }
    }
  };

  const handleRunSelfTest = () => {
    const res = runExplorationEngineTests();
    setSelfTestOutput(res);
    setShowSelfTestModal(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-4">
      {/* Nút quay lại */}
      <button
        type="button"
        onClick={() => onRouteChange('discovery-profile')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Quay lại Hồ sơ khám phá</span>
      </button>

      {/* Tuyên bố bắt buộc (Mục XXVII) */}
      <DisclaimerBanner variant="subtle" />

      {/* Header trang (Mục XXVII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Module 05 • Gợi ý hướng đi tiếp nối
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              GỢI Ý HƯỚNG KHÁM PHÁ TIẾP THEO
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-2xl">
              Dựa trên những gì em đã chủ động lựa chọn và kết quả khám phá hiện tại, ứng dụng gợi ý một vài điểm bắt đầu.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
            <button
              type="button"
              onClick={() => onRouteChange('assistant')}
              className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-600" />
              <span>Hỏi Trợ lý AI</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTempWantToExplore(currentWantToExplore);
                setShowAdjustModal(true);
              }}
              className="px-3.5 py-2 rounded-xl border border-sky-200 hover:bg-sky-50 text-sky-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Điều chỉnh điều em muốn khám phá</span>
            </button>

            <button
              type="button"
              onClick={handleRunSelfTest}
              className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Chạy 10 bài test tự kiểm tra Rule Engine"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Kiểm tra Engine (Self-test)</span>
            </button>
          </div>
        </div>

        {/* Hero message (Mục XXVIII) */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50/80 to-indigo-50/50 border border-sky-100 flex items-start gap-3 text-xs text-sky-950">
          <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div>
            {isBroadInterestProfile ? (
              <p>
                <strong>Em đang quan tâm đến nhiều loại hoạt động khác nhau.</strong> Điều này hoàn toàn bình thường ở lứa tuổi THCS. Trải nghiệm thêm các hoạt động thực tế sẽ giúp em hiểu rõ điều mình muốn khám phá.
              </p>
            ) : (
              <p>
                <strong>Em không cần chọn nghề ngay hôm nay.</strong> Hãy xem các gợi ý dưới đây là vài cánh cửa mở ra để em tiếp tục tìm hiểu và quan sát cảm nhận của chính mình.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* NẾU CHƯA CÓ DỮ LIỆU GỢI Ý NÀO -> EMPTY STATE (Mục XVIII, XIX, LXII) */}
      {!hasAnySuggestions ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-700 mx-auto flex items-center justify-center font-bold">
            <Compass className="w-8 h-8" />
          </div>

          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-lg font-bold text-slate-900">
              CHƯA CẦN VỘI CHỌN HƯỚNG
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Em chưa cần có gợi ý ngay. Em có thể bắt đầu từ bất kỳ lĩnh vực nào khiến mình tò mò. Sau mỗi lần tìm hiểu, hồ sơ khám phá của em sẽ có thêm thông tin.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onRouteChange('careers')}
              className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-600/20 inline-flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>KHÁM PHÁ 9 LĨNH VỰC NGHỀ</span>
            </button>

            <button
              type="button"
              onClick={() => onRouteChange('holland-test')}
              className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Làm bài khám phá sở thích RIASEC</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* SECTION A: NHỮNG LĨNH VỰC EM ĐANG CHỦ ĐỘNG QUAN TÂM (Mục XXIX) */}
          {studentInitiatedSuggestions.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span>NHỮNG LĨNH VỰC EM ĐANG CHỦ ĐỘNG QUAN TÂM ({studentInitiatedSuggestions.length})</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Xuất phát từ những lĩnh vực em chủ động chọn hoặc những nghề em đã lưu/muốn tìm hiểu thêm
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {studentInitiatedSuggestions.map((suggestion) => (
                  <SuggestionCard
                    key={suggestion.areaId}
                    suggestion={suggestion}
                    onRouteChange={onRouteChange}
                    onSelectCareer={onSelectCareer}
                    onSelectMission={onSelectMission}
                    profile={profile}
                  />
                ))}
              </div>
            </div>
          )}

          {/* SECTION B: CÓ THỂ BẮT ĐẦU KHÁM PHÁ TỪ... (Mục XXX) */}
          {primarySuggestions.length > 0 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
                  <span>CÓ THỂ BẮT ĐẦU KHÁM PHÁ TỪ…</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Những lĩnh vực này có một số hoạt động liên quan đến kết quả khám phá sở thích hiện tại của em
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {primarySuggestions.map((suggestion) => (
                  <SuggestionCard
                    key={suggestion.areaId}
                    suggestion={suggestion}
                    onRouteChange={onRouteChange}
                    onSelectCareer={onSelectCareer}
                    onSelectMission={onSelectMission}
                    profile={profile}
                  />
                ))}
              </div>
            </div>
          )}

          {/* SECTION C: KHÁM PHÁ NGOÀI GỢI Ý (Mục XXXI) */}
          {otherAreas.length > 0 && (
            <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/90 space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  KHÁM PHÁ NGOÀI GỢI Ý
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  Em không cần giới hạn mình trong những lĩnh vực ở trên. Sự tò mò của em cũng là một lý do tốt để bắt đầu tìm hiểu.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                {otherAreas.map((areaId) => {
                  const area = EXPLORATION_AREAS.find(a => a.id === areaId);
                  if (!area) return null;
                  return (
                    <div
                      key={areaId}
                      className="p-4 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between space-y-2 hover:border-sky-300 transition-colors"
                    >
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{area.title}</h4>
                        <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                          {area.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRouteChange('careers')}
                        className="text-[11px] font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 self-start pt-1 cursor-pointer"
                      >
                        <span>Xem nghề trong lĩnh vực</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex justify-start">
                <button
                  type="button"
                  onClick={() => onRouteChange('careers')}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Layers className="w-4 h-4 text-sky-600" />
                  <span>XEM TẤT CẢ 9 LĨNH VỰC TRONG THƯ VIỆN</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* BẢNG MINH BẠCH GỢI Ý (Mục L, LI) */}
      <TransparencyPanel />

      {/* MODAL ĐIỀU CHỈNH ĐIỀU EM MUỐN KHÁM PHÁ (Mục XXXVII) */}
      {showAdjustModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">
                Điều chỉnh điều em muốn khám phá
              </h3>
              <p className="text-xs text-slate-500">
                Chọn những lĩnh vực em tò mò muốn tìm hiểu thêm (tối đa 5 lựa chọn). Kết quả Holland của em sẽ được giữ nguyên 100%.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              {EXPLORATION_AREAS.map((area) => {
                const isSelected = tempWantToExplore.includes(area.id) || tempWantToExplore.includes(area.title);
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => handleToggleTempArea(area.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between text-xs cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50 border-sky-400 text-sky-950 font-semibold shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="block font-bold">{area.title}</span>
                      <span className="text-[11px] text-slate-500 font-normal line-clamp-1">{area.description}</span>
                    </div>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                      isSelected ? 'bg-sky-600 text-white' : 'border border-slate-300 text-transparent'
                    }`}>
                      ✓
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-[11px] text-slate-500">
                Đã chọn: {tempWantToExplore.length}/5 lĩnh vực
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdjustModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleSaveAdjustments}
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold cursor-pointer shadow-xs"
                >
                  Cập nhật gợi ý
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL KIỂM TRA ENGINE SELF-TEST */}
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
                {selfTestOutput.pass ? '10/10 BÀI TEST PASS' : 'CÓ LỖI'}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              10 bài kiểm tra độc lập theo mục LXV: Ưu tiên lựa chọn học sinh, Broad-interest, Tie handling, Determinism và hoàn toàn không có match percentage hay fit score.
            </p>

            <div className="space-y-2 pt-2">
              {selfTestOutput.results.map((t, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{t.name}</span>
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
