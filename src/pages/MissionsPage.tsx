import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  HelpCircle, 
  Sparkles, 
  AlertCircle, 
  RefreshCw, 
  Star, 
  Bot, 
  MessageSquare,
  Wrench,
  Lightbulb,
  Shield,
  ArrowRight,
  Compass
} from 'lucide-react';
import { AppRoute, StudentProfile, CareerMission, CareerExploration, Reflection, PostReflectionDecision, PostReflectionDecisionType } from '../types';
import { SAMPLE_MISSIONS } from '../data/mockData';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { saveStudentProfile } from '../services/storageService';
import { getCareerReflectionGuidance } from '../services/careerAiService';

interface MissionsPageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
  onProfileUpdated: (profile: StudentProfile) => void;
  selectedMissionId?: string | null;
}

export const MissionsPage: React.FC<MissionsPageProps> = ({
  onRouteChange,
  profile,
  onProfileUpdated,
  selectedMissionId
}) => {
  const [currentMissionIndex, setCurrentMissionIndex] = useState<number>(0);
  const [stage, setStage] = useState<'before' | 'simulation' | 'after' | 'completed'>('before');
  
  // State phản tư trước & sau
  const [beforeThought, setBeforeThought] = useState('');
  const [afterThought, setAfterThought] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [selfReportedInterest, setSelfReportedInterest] = useState<number>(4);

  // Phản tư gợi mở với AI sau nhiệm vụ (Module 06)
  const [aiReflectionAdvice, setAiReflectionAdvice] = useState<string | null>(null);
  const [isAskingAi, setIsAskingAi] = useState(false);

  // Lắng nghe selectedMissionId truyền vào từ CareerDetailPage hoặc CareerLibrary
  useEffect(() => {
    if (selectedMissionId) {
      const idx = SAMPLE_MISSIONS.findIndex(
        m => m.missionId === selectedMissionId || m.careerId === selectedMissionId
      );
      if (idx !== -1) {
        setCurrentMissionIndex(idx);
        setStage('before');
        setBeforeThought('');
        setAfterThought('');
        setSelectedOptions({});
        setSelfReportedInterest(4);
        setAiReflectionAdvice(null);
      }
    }
  }, [selectedMissionId]);

  const activeMission: CareerMission = SAMPLE_MISSIONS[currentMissionIndex] || SAMPLE_MISSIONS[0];

  const handleAskAiReflection = async () => {
    setIsAskingAi(true);
    try {
      const res = await getCareerReflectionGuidance(
        activeMission.careerName,
        afterThought,
        selfReportedInterest,
        {
          topGroups: profile?.hollandResult?.topInterestGroups,
          currentExploredCareerName: activeMission.careerName
        }
      );
      setAiReflectionAdvice(res.content);
    } catch {
      setAiReflectionAdvice('Trợ lý AI đang tạm thời gián đoạn. Cảm nhận của em vẫn được lưu giữ an toàn.');
    } finally {
      setIsAskingAi(false);
    }
  };

  const handleStartMission = () => {
    setStage('simulation');
  };

  const handleSelectOption = (stepId: string, optionId: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [stepId]: optionId
    }));
  };

  const allStepsAnswered = activeMission.steps.every(step => !!selectedOptions[step.id]);

  const handleFinishSimulation = () => {
    setStage('after');
  };

  const handleCompleteAll = () => {
    if (!profile) return;

    const newExploration: CareerExploration = {
      careerId: activeMission.careerId,
      careerName: activeMission.careerName,
      missionId: activeMission.missionId,
      missionTitle: activeMission.title,
      responses: selectedOptions,
      selfReportedInterest,
      wantToExploreMore: selfReportedInterest >= 4,
      completedAt: new Date().toISOString()
    };

    const newReflection: Reflection = {
      missionId: activeMission.missionId,
      careerId: activeMission.careerId,
      before: beforeThought.trim() || undefined,
      after: afterThought.trim() || undefined,
      submittedAt: new Date().toISOString()
    };

    const updatedProfile: StudentProfile = {
      ...profile,
      careerExplorations: [...profile.careerExplorations.filter(e => e.missionId !== activeMission.missionId), newExploration],
      reflections: [...profile.reflections.filter(r => r.missionId !== activeMission.missionId), newReflection]
    };

    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);
    setStage('completed');
  };

  const handleResetForAnother = (index: number) => {
    setCurrentMissionIndex(index);
    setStage('before');
    setBeforeThought('');
    setAfterThought('');
    setSelectedOptions({});
    setSelfReportedInterest(4);
    setAiReflectionAdvice(null);
  };

  const handleRecordDecision = (decision: PostReflectionDecisionType, targetRoute?: AppRoute) => {
    if (!profile) return;
    const newDecision: PostReflectionDecision = {
      missionId: activeMission.missionId,
      careerId: activeMission.careerId,
      decision,
      decidedAt: new Date().toISOString()
    };
    const existingDecisions = (profile.postReflectionDecisions || []).filter(d => d.missionId !== activeMission.missionId);
    const updated: StudentProfile = {
      ...profile,
      postReflectionDecisions: [...existingDecisions, newDecision]
    };
    saveStudentProfile(updated);
    onProfileUpdated(updated);

    if (targetRoute) {
      onRouteChange(targetRoute);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Disclaimer Banner Bắt buộc */}
      <DisclaimerBanner variant="prominent" />

      {/* Header chọn nhiệm vụ mô phỏng */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            Khối 3 • Trải nghiệm nghề
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Nhiệm Vụ Mô Phỏng (Career Missions)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Đặt mình vào vai trò công việc để quan sát thực tế và cảm nhận mức độ hứng thú của bản thân.
          </p>
        </div>

        {/* Tab chọn nhanh giữa 5 nhiệm vụ ưu tiên */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {SAMPLE_MISSIONS.map((m, idx) => (
            <button
              key={m.missionId}
              onClick={() => handleResetForAnother(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                currentMissionIndex === idx
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {m.careerName}
            </button>
          ))}
        </div>
      </div>

      {/* THÔNG TIN NHIỆM VỤ ĐANG CHỌN */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md">
              Không gian: {activeMission.environment}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
              {activeMission.title}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Vai trò: <strong className="text-slate-800">{activeMission.careerName}</strong>
            </p>
          </div>

          <div className="sm:text-right">
            <span className="text-[11px] text-slate-400 block font-medium">Tiến trình</span>
            <span className="text-xs font-bold text-sky-600 uppercase font-mono">
              {stage === 'before' ? '1. Trước nhiệm vụ' : stage === 'simulation' ? '2. Mô phỏng thực tế' : stage === 'after' ? '3. Nhìn lại & AI' : '✓ Đã hoàn thành'}
            </span>
          </div>
        </div>

        {/* BƯỚC 1: TRƯỚC NHIỆM VỤ (Before Reflection) */}
        {stage === 'before' && (
          <div className="space-y-6">
            <div className="bg-sky-50/70 p-5 rounded-2xl border border-sky-100 text-xs text-slate-700 space-y-2">
              <p className="font-bold text-sky-950 text-sm">🎯 Mục tiêu trải nghiệm nghề:</p>
              <p className="leading-relaxed">{activeMission.description}</p>
            </div>

            {/* Khối Tổng quan vai trò & Điểm học hỏi */}
            {activeMission.overview && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    <span>Điểm học hỏi then chốt:</span>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-1 pl-4 list-disc">
                    {activeMission.overview.learningPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                    <Wrench className="w-4 h-4 text-sky-600" />
                    <span>Công cụ & Thiết bị thường gặp:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {activeMission.overview.typicalTools.map((tool, i) => (
                      <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="before-thought-input" className="block text-sm font-bold text-slate-800">
                “Trước khi trải nghiệm, em nghĩ công việc trong nhóm nghề này chủ yếu làm gì?”
              </label>
              <textarea
                id="before-thought-input"
                value={beforeThought}
                onChange={(e) => setBeforeThought(e.target.value.slice(0, 200))}
                rows={3}
                placeholder="Ví dụ: Em nghĩ công việc này cần sự cẩn thận, biết sử dụng dụng cụ và có sự giao tiếp tốt..."
                className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>(Tối đa 200 ký tự • Không bắt buộc • Vui lòng không nhập thông tin cá nhân)</span>
                <span>{beforeThought.length}/200</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleStartMission}
                className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-colors shadow-md shadow-sky-600/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Bắt đầu giải quyết tình huống mô phỏng</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* BƯỚC 2: MÔ PHỎNG TÌNH HUỐNG (Simulation) */}
        {stage === 'simulation' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span>Đang giải quyết <strong>{activeMission.steps.length} tình huống thực tế</strong></span>
              <span>Đã chọn: <strong>{Object.keys(selectedOptions).length}/{activeMission.steps.length}</strong></span>
            </div>

            {activeMission.steps.map((step, sIdx) => {
              const selected = selectedOptions[step.id];
              return (
                <div key={step.id} className="space-y-4 p-5 sm:p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-sky-600 text-white text-xs font-bold flex items-center justify-center font-mono">
                        {sIdx + 1}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        {step.title}
                      </h3>
                    </div>
                    {selected && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Đã chọn</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 bg-white p-4 rounded-xl border border-slate-200 leading-relaxed font-medium">
                    📍 <strong>Tình huống:</strong> {step.situation}
                  </p>

                  {step.contextHint && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-sky-50/60 border border-sky-100 text-xs text-sky-900">
                      <HelpCircle className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span><strong>Gợi ý tư duy nghề:</strong> {step.contextHint}</span>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <p className="text-xs font-bold text-slate-800">
                      ❓ {step.question}
                    </p>
                    
                    <div className="space-y-2.5 pt-1">
                      {step.options.map((opt) => (
                        <label
                          key={opt.id}
                          className={`flex items-start gap-3 p-4 rounded-xl border text-xs sm:text-sm cursor-pointer transition-all ${
                            selected === opt.id
                              ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-400 shadow-2xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`step_${step.id}`}
                            value={opt.id}
                            checked={selected === opt.id}
                            onChange={() => handleSelectOption(step.id, opt.id)}
                            className="mt-0.5 text-sky-600 focus:ring-sky-500 shrink-0 cursor-pointer"
                          />
                          <div className="space-y-1.5 flex-1">
                            <span className="text-slate-800 font-medium block leading-relaxed">
                              {opt.text}
                            </span>
                            {selected === opt.id && (
                              <div className="text-xs text-sky-900 bg-sky-100/70 p-3 rounded-lg border border-sky-200/80 leading-relaxed space-y-1">
                                <span className="font-bold flex items-center gap-1 text-sky-950">
                                  <Sparkles className="w-3.5 h-3.5 text-sky-700" />
                                  Ý nghĩa thực tế trong nghề nghiệp:
                                </span>
                                <p>{opt.rationale}</p>
                              </div>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage('before')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                ← Quay lại mục tiêu
              </button>

              <button
                type="button"
                onClick={handleFinishSimulation}
                className="px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-colors shadow-md shadow-sky-600/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Chuyển sang phần nhìn lại & Phản tư</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* BƯỚC 3: NHÌN LẠI SAU NHIỆM VỤ (After Reflection & Self-Reported Interest) */}
        {stage === 'after' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="after-thought-input" className="block text-sm font-bold text-slate-800">
                “Sau khi trải nghiệm, điều gì về nghề khiến em hiểu khác đi?”
              </label>
              <textarea
                id="after-thought-input"
                value={afterThought}
                onChange={(e) => setAfterThought(e.target.value.slice(0, 200))}
                rows={3}
                placeholder="Ví dụ: Em nhận ra công việc này đòi hỏi sự kiên nhẫn, điềm tĩnh và giao tiếp khéo léo hơn em tưởng..."
                className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>(Tối đa 200 ký tự • Không bắt buộc • Không chấm điểm đúng/sai)</span>
                <span>{afterThought.length}/200</span>
              </div>
            </div>

            {/* Thang đo mức độ hứng thú tự báo cáo */}
            <div className="space-y-3 p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
              <label className="block text-sm font-bold text-amber-950">
                “Sau trải nghiệm này, em muốn tìm hiểu thêm về nhóm nghề này ở mức nào?”
              </label>
              <p className="text-xs text-amber-800">
                (Chỉ số hứng thú tự báo cáo – KHÔNG phải điểm số đánh giá năng lực của em)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-2">
                {[
                  { val: 1, label: '1 – Chưa muốn tìm hiểu thêm' },
                  { val: 2, label: '2 – Hơi ít' },
                  { val: 3, label: '3 – Chưa chắc chắn' },
                  { val: 4, label: '4 – Khá muốn tìm hiểu thêm' },
                  { val: 5, label: '5 – Rất muốn tiếp tục khám phá' }
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setSelfReportedInterest(item.val)}
                    className={`p-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                      selfReportedInterest === item.val
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs ring-2 ring-amber-400/30'
                        : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-100/50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Khối phản tư gợi mở cùng Trợ lý AI (Module 06) */}
            <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-indigo-950">
                      Gợi mở phản tư cùng Trợ lý AI (Tùy chọn)
                    </h4>
                    <p className="text-[11px] text-indigo-700">
                      Nhận lời nhắn động viên và gợi ý hướng tìm hiểu tiếp theo dựa trên cảm nhận của em.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAskAiReflection}
                  disabled={isAskingAi}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer shrink-0"
                >
                  {isAskingAi ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang suy nghĩ...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Lắng nghe phản hồi AI</span>
                    </>
                  )}
                </button>
              </div>

              {aiReflectionAdvice && (
                <div className="p-4 rounded-xl bg-white border border-indigo-100 text-xs text-slate-700 leading-relaxed whitespace-pre-line shadow-2xs">
                  {aiReflectionAdvice}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage('simulation')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                ← Quay lại tình huống
              </button>

              <button
                type="button"
                onClick={handleCompleteAll}
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-md shadow-emerald-600/20 flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Lưu vào Nhật ký trải nghiệm của em</span>
              </button>
            </div>
          </div>
        )}

        {/* BƯỚC 4: HOÀN THÀNH */}
        {stage === 'completed' && (
          <div className="py-6 space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-extrabold text-slate-900">
                Đã ghi nhận trải nghiệm của em!
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Mọi quan sát, cảm nhận phản tư và mức độ hứng thú tự báo cáo của em về nghề <strong className="text-slate-800">{activeMission.careerName}</strong> đã được lưu giữ an toàn trong Hồ sơ cá nhân.
              </p>
            </div>

            {/* Thẻ tóm tắt kết quả nhiệm vụ */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 max-w-lg mx-auto text-xs">
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
                <span className="font-bold text-slate-700">Nhiệm vụ vừa thực hiện:</span>
                <span className="font-semibold text-slate-900">{activeMission.title}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
                <span className="font-bold text-slate-700">Mức độ muốn tìm hiểu thêm:</span>
                <span className="font-bold text-amber-600 flex items-center gap-1">
                  {'★'.repeat(selfReportedInterest)}{'☆'.repeat(5 - selfReportedInterest)} ({selfReportedInterest}/5)
                </span>
              </div>
              {afterThought && (
                <div className="space-y-1 pt-1">
                  <span className="font-bold text-slate-700 block">Điều em hiểu khác đi:</span>
                  <p className="text-slate-600 italic">“{afterThought}”</p>
                </div>
              )}
            </div>

            {/* Lựa chọn bước khám phá tiếp theo (Section XXXIII & XXXIV) */}
            <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-100 max-w-lg mx-auto space-y-3 text-xs">
              <span className="font-bold text-slate-800 block text-center">
                Bước khám phá tiếp theo em muốn chọn là gì?
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleRecordDecision('explore_same_career');
                    handleResetForAnother(currentMissionIndex);
                  }}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-left font-medium transition-colors"
                >
                  ① Thử thêm cùng nghề này
                </button>
                <button
                  type="button"
                  onClick={() => handleRecordDecision('explore_same_area_diff_career', 'careers')}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-left font-medium transition-colors"
                >
                  ② Nghề khác cùng lĩnh vực
                </button>
                <button
                  type="button"
                  onClick={() => handleRecordDecision('explore_different_area', 'careers')}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-left font-medium transition-colors"
                >
                  ③ Chuyển sang lĩnh vực khác
                </button>
                <button
                  type="button"
                  onClick={() => handleRecordDecision('view_profile', 'profile')}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-left font-medium transition-colors"
                >
                  ④ Xem Hồ sơ & Lập Kế hoạch
                </button>
              </div>
            </div>

            {/* Các nút điều hướng tiếp theo */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  handleRecordDecision('view_profile', 'profile');
                }}
                className="w-full sm:w-auto px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-600/20 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Xem Hồ sơ & Lập Kế hoạch Hành động</span>
              </button>

              <button
                type="button"
                onClick={() => onRouteChange('assistant')}
                className="w-full sm:w-auto px-5 py-3.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold border border-indigo-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Bot className="w-4 h-4 text-indigo-600" />
                <span>Hỏi thêm Trợ lý AI về nghề này</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleRecordDecision('explore_different_area');
                  handleResetForAnother((currentMissionIndex + 1) % SAMPLE_MISSIONS.length);
                }}
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                Thử nhiệm vụ nghề tiếp theo →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
