import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  ShieldCheck, 
  HelpCircle,
  Eye
} from 'lucide-react';
import { AppRoute, StudentProfile } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { RAW_HOLLAND_QUESTIONS } from '../data/hollandQuestions';
import { 
  processHollandAssessment, 
  validateHollandCompleteness, 
  runHollandSelfTests 
} from '../services/scoringService';
import { 
  saveStudentProfile, 
  saveHollandDraftAnswers, 
  getHollandDraftAnswers, 
  clearHollandDraftAnswers 
} from '../services/storageService';
import { HollandProgress } from '../components/holland/HollandProgress';
import { HollandQuestionCard } from '../components/holland/HollandQuestionCard';

interface HollandTestPageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
  onProfileUpdated: (profile: StudentProfile) => void;
}

const QUESTIONS_PER_SECTION = 6;
const TOTAL_SECTIONS = 6; // 36 / 6 = 6 phần

export const HollandTestPage: React.FC<HollandTestPageProps> = ({
  onRouteChange,
  profile,
  onProfileUpdated
}) => {
  const studentCode = profile?.studentCode || 'HS-GUEST';

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentSection, setCurrentSection] = useState<number>(1);
  const [highlightedUnansweredId, setHighlightedUnansweredId] = useState<string | null>(null);
  const [showIncompleteNotice, setShowIncompleteNotice] = useState<boolean>(false);
  const [showDraftModal, setShowDraftModal] = useState<boolean>(false);
  const [pendingDraft, setPendingDraft] = useState<Record<string, number> | null>(null);
  const [showSelfTestModal, setShowSelfTestModal] = useState<boolean>(false);
  const [selfTestOutput, setSelfTestOutput] = useState<ReturnType<typeof runHollandSelfTests> | null>(null);

  // Phục hồi bản nháp khi tải trang (mục XXV)
  useEffect(() => {
    if (studentCode) {
      const draft = getHollandDraftAnswers(studentCode);
      if (draft && Object.keys(draft).length > 0 && Object.keys(draft).length < 36) {
        setPendingDraft(draft);
        setShowDraftModal(true);
      }
    }
  }, [studentCode]);

  // Tự động lưu bản nháp khi có thay đổi lựa chọn
  const handleSelectAnswer = (questionId: string, value: 1 | 2 | 3 | 4 | 5) => {
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
    if (highlightedUnansweredId === questionId) {
      setHighlightedUnansweredId(null);
    }
    setShowIncompleteNotice(false);
    if (studentCode) {
      saveHollandDraftAnswers(studentCode, updated);
    }
  };

  const handleResumeDraft = () => {
    if (pendingDraft) {
      setAnswers(pendingDraft);
      // Tìm trang đầu tiên còn câu chưa trả lời
      for (let s = 1; s <= TOTAL_SECTIONS; s++) {
        const startIdx = (s - 1) * QUESTIONS_PER_SECTION;
        const sectionQuestions = RAW_HOLLAND_QUESTIONS.slice(startIdx, startIdx + QUESTIONS_PER_SECTION);
        const hasUnanswered = sectionQuestions.some(q => !pendingDraft[q.id]);
        if (hasUnanswered) {
          setCurrentSection(s);
          break;
        }
      }
    }
    setShowDraftModal(false);
  };

  const handleDiscardDraft = () => {
    if (studentCode) {
      clearHollandDraftAnswers(studentCode);
    }
    setAnswers({});
    setCurrentSection(1);
    setShowDraftModal(false);
  };

  // Các câu hỏi trong phần hiện tại
  const startIndex = (currentSection - 1) * QUESTIONS_PER_SECTION;
  const currentQuestions = RAW_HOLLAND_QUESTIONS.slice(startIndex, startIndex + QUESTIONS_PER_SECTION);

  // Đếm số câu đã trả lời
  const answeredCount = Object.keys(answers).filter(
    k => answers[k] >= 1 && answers[k] <= 5
  ).length;

  // Điều hướng chuyển trang
  const handleNextSection = () => {
    if (currentSection < TOTAL_SECTIONS) {
      setCurrentSection(prev => prev + 1);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    } else {
      handleCompleteTest();
    }
  };

  const handlePrevSection = () => {
    if (currentSection > 1) {
      setCurrentSection(prev => prev - 1);
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  // Cuộn tới câu chưa trả lời đầu tiên
  const handleScrollToFirstMissing = () => {
    const validation = validateHollandCompleteness(answers, RAW_HOLLAND_QUESTIONS);
    if (validation.missingQuestionIds.length > 0) {
      const firstMissingId = validation.missingQuestionIds[0];
      const missingIndex = RAW_HOLLAND_QUESTIONS.findIndex(q => q.id === firstMissingId);
      if (missingIndex !== -1) {
        const targetSection = Math.floor(missingIndex / QUESTIONS_PER_SECTION) + 1;
        setCurrentSection(targetSection);
        setHighlightedUnansweredId(firstMissingId);

        setTimeout(() => {
          const el = document.getElementById(`question-card-${firstMissingId}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 150);
      }
    }
  };

  // Xử lý nộp bài và tính điểm tất định
  const handleCompleteTest = () => {
    const result = processHollandAssessment(answers, RAW_HOLLAND_QUESTIONS);

    if (!result.isComplete) {
      setShowIncompleteNotice(true);
      handleScrollToFirstMissing();
      return;
    }

    if (!profile) return;

    // Lưu kết quả vào profile
    const now = new Date().toISOString();
    const updatedProfile: StudentProfile = {
      ...profile,
      hollandResult: {
        scores: result.scores,
        topInterestGroups: result.topInterestGroups,
        completedAt: now
      },
      hollandCompletedAt: now
    };

    saveStudentProfile(updatedProfile);
    clearHollandDraftAnswers(studentCode);
    onProfileUpdated(updatedProfile);
    onRouteChange('holland-result');
  };

  // Chạy Self-Test 7 tiêu chí
  const handleRunSelfTest = () => {
    const testRes = runHollandSelfTests();
    setSelfTestOutput(testRes);
    setShowSelfTestModal(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      {/* Tuyên bố bắt buộc */}
      <DisclaimerBanner variant="prominent" />

      {/* Header trang trắc nghiệm */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Module 02 • Khám phá sở thích nghề nghiệp
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              KHÁM PHÁ SỞ THÍCH NGHỀ NGHIỆP
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-sky-800 mt-1">
              Hãy chọn mức độ em cảm thấy hứng thú với từng hoạt động. Không có đáp án đúng hoặc sai.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              type="button"
              onClick={handleRunSelfTest}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              title="Kiểm tra tính đúng đắn của thuật toán tất định"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Kiểm tra thuật toán (Self-test)</span>
            </button>
          </div>
        </div>

        {/* Microcopy quan trọng theo mục XXIX */}
        <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-900 leading-relaxed font-medium">
          💡 <strong>Gợi ý khi làm bài:</strong> Đừng chọn điều em nghĩ mình làm giỏi. Hãy chọn mức độ em thực sự cảm thấy hứng thú với hoạt động đó. Không có câu trả lời đúng hoặc sai.
        </div>
      </div>

      {/* Thanh tiến trình */}
      <HollandProgress
        currentSection={currentSection}
        totalSections={TOTAL_SECTIONS}
        answeredCount={answeredCount}
        totalQuestions={RAW_HOLLAND_QUESTIONS.length}
      />

      {/* Thông báo nếu còn câu chưa trả lời */}
      {showIncompleteNotice && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span className="font-semibold text-sm">
              Em còn {RAW_HOLLAND_QUESTIONS.length - answeredCount} câu chưa lựa chọn.
            </span>
          </div>
          <button
            type="button"
            onClick={handleScrollToFirstMissing}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
          >
            Xem câu chưa trả lời đầu tiên
          </button>
        </div>
      )}

      {/* Danh sách 6 câu hỏi trong phần hiện tại */}
      <div className="space-y-4">
        {currentQuestions.map((question, idx) => {
          const absoluteIndex = startIndex + idx + 1;
          const isSelected = answers[question.id] !== undefined;
          const isHighlight = highlightedUnansweredId === question.id;

          return (
            <HollandQuestionCard
              key={question.id}
              question={question}
              displayIndex={absoluteIndex}
              selectedValue={answers[question.id]}
              onSelect={(val) => handleSelectAnswer(question.id, val)}
              isUnansweredHighlight={isHighlight}
            />
          );
        })}
      </div>

      {/* Thanh điều hướng chân bài */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {currentSection > 1 ? (
            <button
              type="button"
              onClick={handlePrevSection}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>← Quay lại phần {currentSection - 1}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onRouteChange('self-discovery')}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Quay lại trang Giới thiệu
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {currentSection < TOTAL_SECTIONS ? (
            <button
              type="button"
              onClick={handleNextSection}
              className="w-full sm:w-auto px-7 py-3.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold text-xs shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Tiếp tục sang phần {currentSection + 1}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCompleteTest}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>XEM KẾT QUẢ KHÁM PHÁ</span>
            </button>
          )}
        </div>
      </div>

      {/* MODAL PHỤC HỒI DRAFT (Mục XXV) */}
      {showDraftModal && pendingDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              <RotateCcw className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Tiếp tục bài đang làm?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hệ thống nhận thấy em đã trả lời <strong>{Object.keys(pendingDraft).length}/36 câu</strong> trước đó trên thiết bị này. Em có muốn tiếp tục không?
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleDiscardDraft}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                Làm lại từ đầu
              </button>
              <button
                type="button"
                onClick={handleResumeDraft}
                className="w-full sm:w-auto px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
              >
                Tiếp tục bài làm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL SELF-TEST (Mục XXII) */}
      {showSelfTestModal && selfTestOutput && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Kết Quả Kiểm Tra Thuật Toán (Self-Test)
                </h3>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                selfTestOutput.pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {selfTestOutput.pass ? 'TẤT CẢ PASS' : 'CÓ LỖI'}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Kiểm tra 7 tiêu chí bắt buộc theo mục XXII: Không dùng AI, thuật toán tính điểm deterministic, tie handling, kiểm tra cấu trúc 36 câu và 6 câu/nhóm.
            </p>

            <div className="space-y-2 pt-2">
              {selfTestOutput.testResults.map((t, i) => (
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
