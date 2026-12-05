import React, { useState, useRef } from 'react';
import { 
  User, 
  Activity, 
  BookOpen, 
  CheckCircle2, 
  Trash2, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Lightbulb, 
  AlertCircle,
  Plus,
  Compass,
  FileText,
  Star,
  CheckSquare,
  Square,
  Clock,
  Check,
  RefreshCw,
  ExternalLink,
  Printer,
  Download,
  Upload,
  Loader2,
  MessageSquare,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { AppRoute, StudentProfile, ActionPlanItem, ActionPlan } from '../types';
import { HOLLAND_GROUPS } from '../data/mockData';
import { getCareerById } from '../data/careers';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { deleteStudentData, saveStudentProfile } from '../services/storageService';
import { BookmarkCheck, BookmarkX } from 'lucide-react';
import { 
  ACTION_PLAN_CATEGORIES, 
  generateRecommendedGoals, 
  createDefaultActionPlan,
  generateAiGoalsForProfile
} from '../services/actionPlanService';
import { PortfolioPrintModal } from '../components/profile/PortfolioPrintModal';

interface ProfilePageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
  onProfileUpdated: (profile: StudentProfile) => void;
  onProfileDeleted: () => void;
  onSelectCareer?: (careerId: string) => void;
  onSelectMission?: (missionId: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  onRouteChange,
  profile,
  onProfileUpdated,
  onProfileDeleted,
  onSelectCareer,
  onSelectMission
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [isGeneratingAiGoals, setIsGeneratingAiGoals] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [showDiscussionGuide, setShowDiscussionGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Form State thêm mục tiêu Action Plan
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDesc, setNewGoalDesc] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<ActionPlanItem['category']>('research');
  const [newGoalTimeframe, setNewGoalTimeframe] = useState('Trong 2 tuần tới');

  // Personal Notes State
  const [personalNotes, setPersonalNotes] = useState(profile?.actionPlan?.personalNotes || '');
  const [isNotesSaved, setIsNotesSaved] = useState(false);

  const hasHolland = !!profile?.hollandResult;
  const reflections = profile?.studentReflections;
  const wantToExploreList = reflections?.wantToExplore || [];
  const savedCareerIds = profile?.savedCareerIds || [];
  const careerExplorations = profile?.careerExplorations || [];
  const studentReflectionsList = profile?.reflections || [];

  const actionGoals = profile?.actionPlan?.goals || [];
  const completedGoalsCount = actionGoals.filter(g => g.isCompleted).length;
  const totalGoalsCount = actionGoals.length;
  const goalProgressPercent = totalGoalsCount > 0 ? Math.round((completedGoalsCount / totalGoalsCount) * 100) : 0;

  const handleRemoveSavedCareer = (careerId: string) => {
    if (!profile) return;
    const updatedSaved = (profile.savedCareerIds || []).filter(id => id !== careerId);
    const updatedProfile: StudentProfile = {
      ...profile,
      savedCareerIds: updatedSaved
    };
    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);
  };

  const handleOpenCareer = (careerId: string) => {
    if (onSelectCareer) onSelectCareer(careerId);
    onRouteChange('career-detail');
  };

  const handleOpenMission = (missionId: string) => {
    if (onSelectMission) onSelectMission(missionId);
    onRouteChange('missions');
  };

  const handleDeleteAll = () => {
    if (profile) {
      deleteStudentData(profile.studentCode);
      setShowDeleteModal(false);
      onProfileDeleted();
    }
  };

  // ACTION PLAN HANDLERS
  const handleGenerateRecommendedPlan = () => {
    if (!profile) return;
    const recommendedPlan: ActionPlan = createDefaultActionPlan(profile);
    const updatedProfile: StudentProfile = {
      ...profile,
      actionPlan: recommendedPlan
    };
    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);
    setPersonalNotes(recommendedPlan.personalNotes || '');
  };

  const handleGenerateAiPlan = async () => {
    if (!profile) return;
    setIsGeneratingAiGoals(true);
    try {
      const aiGoals = await generateAiGoalsForProfile(profile);
      const currentGoals = profile.actionPlan?.goals || [];
      const updatedGoals = [...currentGoals, ...aiGoals];
      const updatedPlan: ActionPlan = {
        goals: updatedGoals,
        personalNotes: profile.actionPlan?.personalNotes || 'Em mong muốn trải nghiệm thực tế để tự tin trao đổi với người lớn.',
        createdAt: profile.actionPlan?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const updatedProfile: StudentProfile = {
        ...profile,
        actionPlan: updatedPlan
      };
      saveStudentProfile(updatedProfile);
      onProfileUpdated(updatedProfile);
    } catch (err) {
      console.error('Lỗi khi gợi ý kế hoạch bằng AI:', err);
    } finally {
      setIsGeneratingAiGoals(false);
    }
  };

  const handleExportJson = () => {
    if (!profile) return;
    try {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `${profile.studentCode}_ho_so_kham_pha.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (err) {
      console.error('Lỗi xuất tệp JSON:', err);
    }
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);
        if (!parsed || !parsed.studentCode || typeof parsed.studentCode !== 'string') {
          setImportError('Tệp không đúng định dạng hồ sơ học sinh hợp lệ.');
          return;
        }
        saveStudentProfile(parsed);
        onProfileUpdated(parsed);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } catch {
        setImportError('Không thể đọc tệp sao lưu. Vui lòng kiểm tra lại định dạng tệp JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleToggleGoal = (goalId: string) => {
    if (!profile || !profile.actionPlan) return;
    const updatedGoals = profile.actionPlan.goals.map(g => 
      g.id === goalId ? { ...g, isCompleted: !g.isCompleted } : g
    );
    const updatedPlan: ActionPlan = {
      ...profile.actionPlan,
      goals: updatedGoals,
      updatedAt: new Date().toISOString()
    };
    const updatedProfile: StudentProfile = {
      ...profile,
      actionPlan: updatedPlan
    };
    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);
  };

  const handleDeleteGoal = (goalId: string) => {
    if (!profile || !profile.actionPlan) return;
    const updatedGoals = profile.actionPlan.goals.filter(g => g.id !== goalId);
    const updatedPlan: ActionPlan = {
      ...profile.actionPlan,
      goals: updatedGoals,
      updatedAt: new Date().toISOString()
    };
    const updatedProfile: StudentProfile = {
      ...profile,
      actionPlan: updatedPlan
    };
    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !newGoalTitle.trim()) return;

    const newItem: ActionPlanItem = {
      id: `goal_custom_${Date.now()}`,
      title: newGoalTitle.trim(),
      description: newGoalDesc.trim() || 'Mục tiêu học sinh tự đặt ra để tìm hiểu thêm.',
      category: newGoalCategory,
      timeframe: newGoalTimeframe,
      isCompleted: false
    };

    const currentPlan = profile.actionPlan || createDefaultActionPlan(profile);
    const updatedPlan: ActionPlan = {
      ...currentPlan,
      goals: [...currentPlan.goals, newItem],
      updatedAt: new Date().toISOString()
    };

    const updatedProfile: StudentProfile = {
      ...profile,
      actionPlan: updatedPlan
    };

    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);

    // Reset form
    setNewGoalTitle('');
    setNewGoalDesc('');
    setIsAddingGoal(false);
  };

  const handleSaveNotes = () => {
    if (!profile) return;
    const currentPlan = profile.actionPlan || createDefaultActionPlan(profile);
    const updatedPlan: ActionPlan = {
      ...currentPlan,
      personalNotes: personalNotes.trim(),
      updatedAt: new Date().toISOString()
    };
    const updatedProfile: StudentProfile = {
      ...profile,
      actionPlan: updatedPlan
    };
    saveStudentProfile(updatedProfile);
    onProfileUpdated(updatedProfile);
    setIsNotesSaved(true);
    setTimeout(() => setIsNotesSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Tuyên bố bắt buộc (Mục XXXII) */}
      <DisclaimerBanner variant="prominent" />

      {/* Header Hồ Sơ */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold shrink-0">
            <User className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Hồ sơ khám phá nghề nghiệp
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 font-mono">
              {profile?.studentCode || 'HS-XXXX'}
            </h1>
            <p className="text-xs text-slate-500">
              Cập nhật gần nhất: {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleDateString('vi-VN') : 'Mới tạo'}
            </p>
          </div>
        </div>

        {/* Cụm nút thao tác hồ sơ */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          {/* Nút In phiếu / Xuất PDF */}
          <button
            type="button"
            onClick={() => setShowPrintModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            title="In phiếu tổng kết chuẩn GDPT 2018 hoặc lưu dưới dạng PDF"
          >
            <Printer className="w-4 h-4" />
            <span>In phiếu / Xuất PDF</span>
          </button>

          {/* Nút Sao lưu JSON */}
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
            title="Tải tệp sao lưu dữ liệu khám phá về máy"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Sao lưu</span>
          </button>

          {/* Nút Khôi phục JSON */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
            title="Nhập dữ liệu hồ sơ từ tệp sao lưu JSON"
          >
            <Upload className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Khôi phục</span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImportJson} 
            accept=".json,application/json" 
            className="hidden" 
          />

          {/* Nút Xóa dữ liệu */}
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition-colors cursor-pointer"
            title="Xóa hồ sơ khỏi trình duyệt"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden lg:inline">Xóa</span>
          </button>
        </div>
      </div>

      {importError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between">
          <span>{importError}</span>
          <button 
            type="button" 
            onClick={() => setImportError(null)}
            className="text-rose-500 hover:text-rose-700 font-bold px-2 py-0.5 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* NẾU CHƯA CÓ KẾT QUẢ HOLLAND */}
      {!hasHolland ? (
        <div className="bg-white rounded-3xl p-10 border border-slate-200/90 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
            <Compass className="w-8 h-8" />
          </div>

          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-lg font-bold text-slate-900">
              Em chưa có dữ liệu khám phá sở thích
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hãy bắt đầu bằng bài trắc nghiệm 36 câu hỏi ngắn để nhận diện những nhóm hoạt động mình quan tâm nhất hiện tại.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onRouteChange('holland-test')}
              className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-600/20 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>BẮT ĐẦU KHÁM PHÁ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* NẾU ĐÃ LÀM HOLLAND -> HIỂN THỊ ĐẦY ĐỦ 7 KHỐI */
        <div className="space-y-6">
          {/* 1. HOLLAND SUMMARY */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-sky-600" />
                  <span>1. Tóm Tắt Sở Thích Nghề Nghiệp (RIASEC)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Các nhóm hoạt động em quan tâm nhiều trong lần khám phá này
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRouteChange('holland-result')}
                className="text-xs font-semibold text-sky-600 hover:text-sky-800 self-start sm:self-auto cursor-pointer"
              >
                Xem chi tiết kết quả & biểu đồ →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {profile.hollandResult!.topInterestGroups.map((g, idx) => {
                const info = HOLLAND_GROUPS[g];
                const score = profile.hollandResult!.scores[g] ?? 0;
                return (
                  <div key={g} className="p-4 rounded-2xl bg-sky-50/60 border border-sky-100">
                    <div className="flex items-center justify-between text-xs font-bold text-sky-800 mb-1">
                      <span>{idx === 0 ? 'Nổi bật nhất' : `Thứ ${idx + 1}`}</span>
                      <span className="font-mono">{score}/30đ</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{info?.name}</h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{info?.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. CARD HỒ SƠ KHÁM PHÁ BAN ĐẦU */}
          <div className="bg-gradient-to-r from-sky-50 via-indigo-50/50 to-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-sky-700 uppercase tracking-wider block">
                Hồ sơ chi tiết
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                2. Hồ Sơ Khám Phá Ban Đầu
              </h3>
              <p className="text-xs text-slate-600 max-w-lg leading-relaxed">
                Xem cách các sở thích kết hợp, những hoạt động gợi ý nên thử và ghi lại cảm nhận phản tư của em.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onRouteChange('discovery-profile')}
              className="px-5 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs shrink-0 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Xem Hồ Sơ Khám Phá Ban Đầu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3. PHẢN TƯ CỦA EM */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                <span>3. Phản Tư Của Em Sau Khi Khám Phá</span>
              </h3>
              <button
                type="button"
                onClick={() => onRouteChange('discovery-profile')}
                className="text-xs font-semibold text-sky-600 hover:underline cursor-pointer"
              >
                Chỉnh sửa phản tư
              </button>
            </div>

            {reflections?.interestingResult || reflections?.surprisingResult ? (
              <div className="space-y-3 pt-1">
                {reflections.interestingResult && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <span className="font-bold text-slate-700 block">
                      Điều em thấy đúng với sở thích hiện tại:
                    </span>
                    <p className="text-slate-600 italic">“{reflections.interestingResult}”</p>
                  </div>
                )}
                {reflections.surprisingResult && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <span className="font-bold text-slate-700 block">
                      Điều khiến em bất ngờ hoặc chưa chắc chắn:
                    </span>
                    <p className="text-slate-600 italic">“{reflections.surprisingResult}”</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2 text-xs text-slate-500">
                <p>Em chưa ghi lại cảm nhận về kết quả này.</p>
                <button
                  type="button"
                  onClick={() => onRouteChange('discovery-profile')}
                  className="font-bold text-sky-700 hover:underline cursor-pointer"
                >
                  Ghi lại suy nghĩ trong Hồ sơ ban đầu →
                </button>
              </div>
            )}
          </div>

          {/* 4. HƯỚNG ĐANG KHÁM PHÁ & LĨNH VỰC QUAN TÂM */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-indigo-600" />
                  <span>4. Hướng Đang Khám Phá & Lĩnh Vực Quan Tâm</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Các lĩnh vực em chủ động chọn hoặc được hệ thống gợi mở dựa trên hành trình trải nghiệm
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRouteChange('explore-next')}
                className="text-xs font-bold text-sky-600 hover:text-sky-800 self-start sm:self-auto cursor-pointer"
              >
                Xem chi tiết gợi ý hướng đi →
              </button>
            </div>

            {wantToExploreList.length > 0 ? (
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Lĩnh vực em chủ động đánh dấu:
                </span>
                <div className="flex flex-wrap gap-2">
                  {wantToExploreList.map((area, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-900 border border-sky-200 text-xs font-semibold"
                    >
                      ★ {area}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 pt-1">
                Chưa có lĩnh vực nào được chọn. Em có thể chọn trong trang Hồ sơ khám phá ban đầu hoặc xem trang Gợi ý hướng đi tiếp theo.
              </p>
            )}
          </div>

          {/* 5. NGHỀ EM MUỐN TÌM HIỂU THÊM (BOOKMARKED CAREERS) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-sky-600" />
                <span>5. Nghề Em Muốn Tìm Hiểu Thêm ({savedCareerIds.length})</span>
              </h3>
              <button
                type="button"
                onClick={() => onRouteChange('careers')}
                className="text-xs font-semibold text-sky-600 hover:underline cursor-pointer"
              >
                Khám phá thư viện nghề →
              </button>
            </div>

            {savedCareerIds.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {savedCareerIds.map((id) => {
                  const career = getCareerById(id);
                  if (!career) return null;
                  return (
                    <div
                      key={id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-2"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-sm font-bold text-slate-900">{career.name}</h4>
                          <button
                            type="button"
                            onClick={() => handleRemoveSavedCareer(career.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                            title="Bỏ lưu nghề"
                          >
                            <BookmarkX className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">{career.summary}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                        <span className="text-[11px] text-slate-400">
                          {career.missionPriority ? '★ Có trải nghiệm' : 'Thông tin nghề'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenCareer(career.id)}
                          className="font-bold text-sky-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Xem chi tiết</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2 text-xs text-slate-500">
                <p>Em chưa lưu nghề nào. Hãy khám phá thư viện và đánh dấu những nghề khiến em tò mò.</p>
                <button
                  type="button"
                  onClick={() => onRouteChange('careers')}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>Khám phá thư viện nghề</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* 6. NHẬT KÝ TRẢI NGHIỆM NHIỆM VỤ MÔ PHỎNG (MODULE 07) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-teal-600" />
                  <span>6. Nhật Ký Trải Nghiệm Nhiệm Vụ Mô Phỏng ({careerExplorations.length})</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Các vai trò công việc em đã trực tiếp trải nghiệm qua tình huống giả định
                </p>
              </div>

              <button
                type="button"
                onClick={() => onRouteChange('missions')}
                className="text-xs font-semibold text-sky-600 hover:underline self-start sm:self-auto cursor-pointer"
              >
                Khám phá thêm nhiệm vụ khác →
              </button>
            </div>

            {careerExplorations.length > 0 ? (
              <div className="space-y-4 pt-1">
                {careerExplorations.map((exp, idx) => {
                  const ref = studentReflectionsList.find(r => r.missionId === exp.missionId);
                  const interest = exp.selfReportedInterest || 4;
                  return (
                    <div
                      key={exp.missionId || idx}
                      className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/90 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60">
                        <div>
                          <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                            Nghề: {exp.careerName}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 mt-1">
                            {exp.missionTitle}
                          </h4>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="text-[11px] text-slate-400 block">Mức độ tò mò:</span>
                            <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                              {'★'.repeat(interest)}{'☆'.repeat(5 - interest)} ({interest}/5)
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleOpenMission(exp.missionId)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors inline-flex items-center gap-1 cursor-pointer"
                            title="Thử lại nhiệm vụ"
                          >
                            <span>Thử lại</span>
                            <RefreshCw className="w-3 h-3 text-slate-400" />
                          </button>
                        </div>
                      </div>

                      {/* Phản tư trước & sau nhiệm vụ */}
                      {(ref?.before || ref?.after) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                          {ref.before && (
                            <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1">
                              <span className="font-bold text-slate-600 text-[11px] block">
                                💭 Trước khi thử sức, em nghĩ:
                              </span>
                              <p className="text-slate-700 italic">“{ref.before}”</p>
                            </div>
                          )}
                          {ref.after && (
                            <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1">
                              <span className="font-bold text-emerald-800 text-[11px] block">
                                💡 Sau khi thử sức, em hiểu thêm:
                              </span>
                              <p className="text-slate-700 italic">“{ref.after}”</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-teal-50/50 border border-teal-100 text-center space-y-3">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 mx-auto flex items-center justify-center font-bold">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h4 className="text-sm font-bold text-slate-900">
                    Em chưa tham gia nhiệm vụ trải nghiệm mô phỏng nào
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Hãy thử đóng vai kỹ thuật viên CNTT, giáo viên, nhân viên y tế, trồng trọt hoặc hướng dẫn viên du lịch để quan sát tình huống thực tế và cảm nhận mức độ hứng thú của bản thân.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRouteChange('missions')}
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>BẮT ĐẦU TRẢI NGHIỆM MÔ PHỎNG</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* 7. KẾ HOẠCH HÀNH ĐỘNG HỌC TẬP & TÌM HIỂU (MODULE 07) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  <span>7. Kế Hoạch Hành Động Học Tập & Tìm Hiểu (2 Tuần Tới)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Những việc làm cụ thể để biến sự tò mò thành hiểu biết thực tế mà không gây áp lực
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={handleGenerateAiPlan}
                  disabled={isGeneratingAiGoals}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  title="Sử dụng Gemini AI để cá nhân hóa mục tiêu dựa trên sở thích và nghề đã lưu"
                >
                  {isGeneratingAiGoals ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang tạo...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Gợi ý bằng AI</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleGenerateRecommendedPlan}
                  className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  title="Tạo các mục tiêu chuẩn GDPT 2018 theo hệ thống"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Gợi ý chuẩn</span>
                </button>
              </div>
            </div>

            {/* Thanh tiến độ Action Plan */}
            {totalGoalsCount > 0 && (
              <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-indigo-950">
                    Tiến độ hoàn thành: {completedGoalsCount}/{totalGoalsCount} mục tiêu
                  </span>
                  <span className="text-indigo-700 font-mono">{goalProgressPercent}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                  <div 
                    className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                    style={{ width: `${goalProgressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Danh sách mục tiêu Action Plan */}
            {actionGoals.length > 0 ? (
              <div className="space-y-3">
                {actionGoals.map((goal) => {
                  const catInfo = ACTION_PLAN_CATEGORIES[goal.category] || ACTION_PLAN_CATEGORIES.research;
                  return (
                    <div
                      key={goal.id}
                      className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                        goal.isCompleted 
                          ? 'bg-emerald-50/40 border-emerald-200/80' 
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => handleToggleGoal(goal.id)}
                          className={`mt-0.5 transition-colors cursor-pointer ${
                            goal.isCompleted ? 'text-emerald-600' : 'text-slate-400 hover:text-indigo-600'
                          }`}
                          aria-label={goal.isCompleted ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
                        >
                          {goal.isCompleted ? (
                            <CheckSquare className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Square className="w-5 h-5" />
                          )}
                        </button>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${catInfo.badgeClass}`}>
                              {catInfo.label}
                            </span>
                            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                              <Clock className="w-3 h-3" />
                              {goal.timeframe}
                            </span>
                          </div>

                          <h4 className={`text-sm font-bold ${
                            goal.isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'
                          }`}>
                            {goal.title}
                          </h4>

                          <p className={`text-xs ${
                            goal.isCompleted ? 'text-slate-400' : 'text-slate-600'
                          } leading-relaxed`}>
                            {goal.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="text-slate-300 hover:text-rose-500 p-1 rounded-lg transition-colors cursor-pointer shrink-0"
                        title="Xóa mục tiêu này"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-indigo-50/40 border border-indigo-100 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 mx-auto flex items-center justify-center font-bold">
                  <Calendar className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h4 className="text-sm font-bold text-slate-900">
                    Chưa có mục tiêu hành động nào
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Chọn gợi ý từ Trợ lý AI (phân tích sở thích & nghề đã lưu) hoặc gợi ý chuẩn hệ thống để bắt đầu:
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleGenerateAiPlan}
                    disabled={isGeneratingAiGoals}
                    className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {isGeneratingAiGoals ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Đang tạo qua Gemini...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>AI GỢI Ý RIÊNG CHO EM</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleGenerateRecommendedPlan}
                    className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-indigo-600" />
                    <span>GỢI Ý CHUẨN HỆ THỐNG</span>
                  </button>
                </div>
              </div>
            )}

            {/* Khối Thêm mục tiêu của riêng em */}
            <div className="pt-2">
              {!isAddingGoal ? (
                <button
                  type="button"
                  onClick={() => setIsAddingGoal(true)}
                  className="px-4 py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-indigo-400 text-slate-600 hover:text-indigo-700 text-xs font-bold transition-all w-full flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Thêm mục tiêu tìm hiểu của riêng em</span>
                </button>
              ) : (
                <form onSubmit={handleAddGoal} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Thêm mục tiêu mới
                    </h4>
                    <button
                      type="button"
                      onClick={() => setIsAddingGoal(false)}
                      className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      Đóng lại
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Tên mục tiêu:
                      </label>
                      <input
                        type="text"
                        value={newGoalTitle}
                        onChange={(e) => setNewGoalTitle(e.target.value)}
                        placeholder="Ví dụ: Xem một video về cách lập trình phần mềm đơn giản..."
                        className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Mô tả chi tiết việc cần làm:
                      </label>
                      <textarea
                        value={newGoalDesc}
                        onChange={(e) => setNewGoalDesc(e.target.value)}
                        placeholder="Ví dụ: Dành 20 phút ngày chủ nhật để xem và ghi lại 3 điều thú vị..."
                        rows={2}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Hình thức:
                        </label>
                        <select
                          value={newGoalCategory}
                          onChange={(e) => setNewGoalCategory(e.target.value as ActionPlanItem['category'])}
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                        >
                          <option value="research">Tìm hiểu tài liệu</option>
                          <option value="interview">Hỏi chuyện người lớn</option>
                          <option value="video">Xem tư liệu thực tế</option>
                          <option value="mission">Nhiệm vụ mô phỏng</option>
                          <option value="subject">Gắn kết môn học</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          Thời gian dự kiến:
                        </label>
                        <select
                          value={newGoalTimeframe}
                          onChange={(e) => setNewGoalTimeframe(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                        >
                          <option value="Trong tuần này">Trong tuần này</option>
                          <option value="Trong 2 tuần tới">Trong 2 tuần tới</option>
                          <option value="Trong tháng này">Trong tháng này</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsAddingGoal(false)}
                      className="px-3 py-2 rounded-xl text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                    >
                      Thêm vào Kế hoạch
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Ghi chú suy ngẫm cá nhân (Personal Notes) */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="action-plan-notes" className="text-xs font-bold text-slate-800">
                  Ghi chú suy ngẫm cho kế hoạch của em:
                </label>
                {isNotesSaved && (
                  <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Đã lưu ghi chú
                  </span>
                )}
              </div>
              <textarea
                id="action-plan-notes"
                value={personalNotes}
                onChange={(e) => setPersonalNotes(e.target.value)}
                placeholder="Ví dụ: Em muốn dành nhiều thời gian hơn để quan sát các môn khoa học và tự tin trò chuyện cùng thầy cô..."
                rows={3}
                className="w-full p-3.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Lưu ghi chú cá nhân
                </button>
              </div>
            </div>
          </div>

          {/* GÓC HƯỚNG DẪN: TRÒ CHUYỆN CÙNG CHA MẸ & THẦY CÔ */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white space-y-4 shadow-md border border-indigo-900/50">
            <div 
              className="flex items-center justify-between cursor-pointer select-none" 
              onClick={() => setShowDiscussionGuide(!showDiscussionGuide)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Góc Hướng Dẫn: Mở lời trò chuyện cùng Cha Mẹ & Thầy Cô
                  </h3>
                  <p className="text-xs text-indigo-200">
                    4 gợi ý giúp em tự tin chia sẻ hồ sơ khám phá mà không sợ bị phán xét hay áp đặt
                  </p>
                </div>
              </div>
              <button 
                type="button" 
                className="text-indigo-300 hover:text-white p-2 rounded-xl transition-colors cursor-pointer"
                aria-label="Thu gọn hoặc mở rộng hướng dẫn trò chuyện"
              >
                {showDiscussionGuide ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>

            {showDiscussionGuide && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-indigo-800/60 text-xs">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h4 className="font-bold text-amber-300 flex items-center gap-1.5">
                    <span>1. Khi chia sẻ với Cha Mẹ:</span>
                  </h4>
                  <p className="text-slate-200 leading-relaxed text-[11px]">
                    <em>"Bố/mẹ ơi, ở trường con đang tham gia hoạt động trải nghiệm tìm hiểu bản thân. Con đã thử làm bài trắc nghiệm sở thích và nhiệm vụ thực tế này, bố mẹ xem cùng con một chút nhé!"</em>
                  </p>
                  <p className="text-indigo-300 text-[10px]">
                    💡 Hãy chia sẻ những hoạt động em thấy thích trước, thay vì vội vàng nói "con muốn làm nghề này".
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h4 className="font-bold text-sky-300 flex items-center gap-1.5">
                    <span>2. Nếu Cha Mẹ muốn nghề khác với sở thích của em:</span>
                  </h4>
                  <p className="text-slate-200 leading-relaxed text-[11px]">
                    <em>"Con hiểu bố mẹ lo lắng cho tương lai của con. Con đang ở giai đoạn tìm hiểu để biết mình hợp với dạng công việc nào. Bố mẹ kể cho con nghe ngày trước bố mẹ đã chọn việc thế nào được không ạ?"</em>
                  </p>
                  <p className="text-indigo-300 text-[10px]">
                    💡 Lắng nghe kinh nghiệm của cha mẹ sẽ giúp hai bên thấu hiểu nhau hơn.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h4 className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <span>3. Khi trao đổi với Thầy Cô bộ môn / Chủ nhiệm:</span>
                  </h4>
                  <p className="text-slate-200 leading-relaxed text-[11px]">
                    <em>"Thưa thầy/cô, em thấy hồ sơ sở thích của em thiên về nhóm [Kỹ thuật / Nghiên cứu / Xã hội]. Thầy cô cho em hỏi những môn học nào ở lớp 9 và cấp 3 sẽ giúp em phát triển tốt hướng này ạ?"</em>
                  </p>
                  <p className="text-indigo-300 text-[10px]">
                    💡 Thầy cô sẽ gợi ý cách liên hệ bài học với ứng dụng thực tế trong đời sống.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <h4 className="font-bold text-rose-300 flex items-center gap-1.5">
                    <span>4. Nếu em đổi ý sau khi trải nghiệm:</span>
                  </h4>
                  <p className="text-slate-200 leading-relaxed text-[11px]">
                    <em>Hoàn toàn bình thường! Nhận ra mình "không thích" một nghề sau khi thử sức cũng là một phát hiện quý giá giúp em loại trừ và tập trung vào những điều phù hợp hơn.</em>
                  </p>
                  <p className="text-indigo-300 text-[10px]">
                    💡 Em có thể làm lại trắc nghiệm hoặc thử thêm nhiệm vụ nghề nghiệp khác bất cứ lúc nào.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal In & Xuất phiếu hồ sơ */}
      {showPrintModal && (
        <PortfolioPrintModal
          profile={profile}
          onClose={() => setShowPrintModal(false)}
        />
      )}

      {/* Modal Xác nhận xóa dữ liệu */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Trash2 className="w-6 h-6" />
            </div>
            
            <h3 className="text-lg font-bold text-slate-900">
              Xóa toàn bộ dữ liệu của em?
            </h3>
            
            <p className="text-xs text-slate-600 leading-relaxed">
              Mã <strong className="text-slate-800">{profile?.studentCode}</strong> và toàn bộ kết quả trắc nghiệm sở thích, nhật ký trải nghiệm và kế hoạch hành động sẽ bị xóa khỏi trình duyệt này.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleDeleteAll}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
