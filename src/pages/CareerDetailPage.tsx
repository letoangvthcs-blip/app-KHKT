import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  BookOpen, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  GraduationCap, 
  Sparkles, 
  HelpCircle, 
  Info, 
  Wrench, 
  Building2, 
  Lightbulb, 
  ArrowRight,
  Compass,
  Bot
} from 'lucide-react';
import { AppRoute, Career, StudentProfile, CareerExplorationPreference } from '../types';
import { getCareerById, CAREERS_DATABASE } from '../data/careers';
import { EXPLORATION_AREAS } from '../services/interpretationService';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { saveStudentProfile } from '../services/storageService';
import { HOLLAND_GROUPS_DETAIL } from '../data/hollandQuestions';

interface CareerDetailPageProps {
  careerId: string | null;
  onRouteChange: (route: AppRoute) => void;
  onSelectMission?: (missionId: string) => void;
  profile: StudentProfile | null;
  onProfileUpdated?: (profile: StudentProfile) => void;
}

export const CareerDetailPage: React.FC<CareerDetailPageProps> = ({
  careerId,
  onRouteChange,
  onSelectMission,
  profile,
  onProfileUpdated
}) => {
  // Lấy dữ liệu nghề từ CSDL chuẩn
  const career = (careerId ? getCareerById(careerId) : null) || CAREERS_DATABASE[0];
  const area = EXPLORATION_AREAS.find(a => a.id === career.explorationAreaId);

  // Trạng thái đã lưu vào danh sách muốn tìm hiểu
  const isSaved = profile?.savedCareerIds?.includes(career.id) || false;

  // Trạng thái phản hồi cảm nghĩ sau khi đọc nghề (Mục XXXIV)
  const currentPref = profile?.careerPreferences?.find(p => p.careerId === career.id)?.response;
  const [selectedPreference, setSelectedPreference] = useState<'explore_more' | 'unsure' | 'explore_others_first' | undefined>(
    currentPref
  );

  // Ghi nhận lần đầu tiên xem nghề (careerViews - Mục XLII)
  useEffect(() => {
    if (!profile || !career?.id) return;
    const views = profile.careerViews || [];
    const alreadyViewed = views.some(v => v.careerId === career.id);
    if (!alreadyViewed) {
      const updatedProfile: StudentProfile = {
        ...profile,
        careerViews: [...views, { careerId: career.id, firstViewedAt: new Date().toISOString() }]
      };
      saveStudentProfile(updatedProfile);
      if (onProfileUpdated) onProfileUpdated(updatedProfile);
    }
  }, [career?.id]);

  const handleToggleBookmark = () => {
    if (!profile) return;
    const currentSaved = profile.savedCareerIds || [];
    const updatedSaved = isSaved
      ? currentSaved.filter(id => id !== career.id)
      : [...currentSaved, career.id];

    const updatedProfile: StudentProfile = {
      ...profile,
      savedCareerIds: updatedSaved
    };

    saveStudentProfile(updatedProfile);
    if (onProfileUpdated) onProfileUpdated(updatedProfile);
  };

  const handleSelectPreference = (resp: 'explore_more' | 'unsure' | 'explore_others_first') => {
    setSelectedPreference(resp);
    if (!profile) return;

    const currentPrefs = profile.careerPreferences || [];
    const newPrefItem: CareerExplorationPreference = {
      careerId: career.id,
      response: resp,
      updatedAt: new Date().toISOString()
    };

    const updatedPrefs = [
      ...currentPrefs.filter(p => p.careerId !== career.id),
      newPrefItem
    ];

    const updatedProfile: StudentProfile = {
      ...profile,
      careerPreferences: updatedPrefs
    };

    saveStudentProfile(updatedProfile);
    if (onProfileUpdated) onProfileUpdated(updatedProfile);
  };

  const handleGoToMission = () => {
    if (onSelectMission && career.missionIds && career.missionIds.length > 0) {
      onSelectMission(career.missionIds[0]);
    } else if (onSelectMission) {
      onSelectMission(career.id);
    }
    onRouteChange('missions');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Nút quay lại */}
      <button
        type="button"
        onClick={() => onRouteChange('careers')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Quay lại Thư viện nghề</span>
      </button>

      {/* Tuyên bố bắt buộc */}
      <DisclaimerBanner variant="prominent" />

      {/* Header Nghề (Mục XXII) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-sky-800 bg-sky-50 px-3 py-1 rounded-lg border border-sky-100">
                Lĩnh vực: {area?.title}
              </span>
              {career.missionPriority && (
                <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200">
                  ★ Có trải nghiệm mô phỏng
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              {career.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 italic">
              Cùng tìm hiểu nghề này thường có những hoạt động gì.
            </p>

            {/* Info banner giải thích trung tính (Mục XXXV) */}
            <div className="pt-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] text-slate-600 flex items-center gap-2">
                <Info className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span>
                  Em đang xem nghề này trong lĩnh vực <strong>{area?.title}</strong>, một trong những lĩnh vực hiện có liên hệ với hành trình khám phá của em.
                </span>
              </div>
            </div>
          </div>

          {/* Nút Bookmark nhanh */}
          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isSaved
                  ? 'bg-sky-50 border-sky-300 text-sky-800 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-sky-600 fill-sky-200" />
                  <span>Đã lưu vào danh sách</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4 text-slate-400" />
                  <span>Lưu muốn tìm hiểu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* SECTION 1: NGHỀ NÀY LÀM GÌ? (Mục XXIII) */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Nghề này làm gì?
          </h2>
          <p className="text-slate-700 text-sm leading-relaxed bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70">
            {career.summary}
          </p>

          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold text-slate-700 block">
              Những hoạt động thường gặp:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {career.typicalActivities.map((act, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 flex items-start gap-2 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Liên hệ nhóm RIASEC */}
        <div className="pt-2 text-xs text-slate-500 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-700">Hoạt động liên quan tới các nhóm:</span>
          {career.relatedRIASEC.map((r) => (
            <span key={r} className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 font-semibold">
              {HOLLAND_GROUPS_DETAIL[r]?.vietnameseTitle || r}
            </span>
          ))}
          <span className="text-[11px] text-slate-400 italic">
            (Chỉ thể hiện tính chất hoạt động, không mang tính phán đoán hay bắt buộc)
          </span>
        </div>
      </div>

      {/* SECTION 2 & 3: MÔI TRƯỜNG LÀM VIỆC & CÔNG CỤ CÔNG NGHỆ (Mục XXIV, XXV) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Môi trường làm việc */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Building2 className="w-4 h-4 text-sky-600" />
            <span>Môi trường làm việc có thể gặp</span>
          </h3>
          <p className="text-[11px] text-slate-500">
            Không khẳng định mọi người làm nghề này đều làm ở cùng một nơi:
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {career.workEnvironments.map((env, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium"
              >
                📍 {env}
              </span>
            ))}
          </div>
        </div>

        {/* Công cụ và công nghệ */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Wrench className="w-4 h-4 text-teal-600" />
            <span>Công cụ và công nghệ thường gặp</span>
          </h3>
          <p className="text-[11px] text-slate-500">
            Những phương tiện hỗ trợ thực hiện công việc hiệu quả:
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {(career.toolsAndTechnology || ['Máy tính cá nhân', 'Dụng cụ chuyên ngành']).map((tool, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-900 font-medium"
              >
                ⚙ {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 4 & 5: KIẾN THỨC Ở TRƯỜNG & KỸ NĂNG CÓ THỂ RÈN (Mục XXVI, XXVII) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kiến thức ở trường */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-600" />
            <span>Những kiến thức ở trường có thể hỗ trợ</span>
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {career.relatedSchoolSubjects.map((sub, i) => (
              <span key={i} className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-900 font-semibold text-xs">
                {sub}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-200/60 leading-relaxed">
            Những môn học này chỉ là một số nguồn kiến thức có thể hỗ trợ. Kết quả học tập một môn không quyết định em có thể hay không thể tìm hiểu nghề.
          </p>
        </div>

        {/* Kỹ năng có thể thử rèn luyện */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Những kỹ năng em có thể thử rèn luyện</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {career.skillsToExplore.map((skill, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SECTION 6 & 7: CON ĐƯỜNG HỌC TẬP & ĐIỀU NÊN TÌM HIỂU THÊM (Mục XXVIII, XXIX) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Compass className="w-4 h-4 text-sky-600" />
            <span>Có thể tìm hiểu những hướng học tập nào?</span>
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {career.educationPathways.join(' ')}
          </p>
          <p className="text-[11px] text-slate-500 italic">
            Sau THCS, học sinh có thể tiếp tục tìm hiểu các hướng như THPT, giáo dục nghề nghiệp hoặc các chương trình đào tạo phù hợp tùy nghề và mục tiêu cá nhân.
          </p>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-600" />
            <span>Trước khi quyết định khám phá sâu hơn, em nên tìm hiểu...</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-5">
            {career.thingsToConsider.map((thing, i) => (
              <li key={i}>{thing}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* SECTION 8: EM CÓ THỂ THỬ GÌ NGAY BÂY GIỜ? (Mục XXX) */}
      <div className="bg-gradient-to-br from-emerald-50/70 to-teal-50/50 rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            Hoạt động thực tế an toàn
          </span>
          <h3 className="text-lg font-bold text-slate-900 mt-0.5">
            Em có thể thử gì ngay bây giờ?
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Những việc vừa sức mà một học sinh lớp 9 có thể tự làm hoặc làm cùng bạn bè để quan sát cảm nhận:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {career.explorationActivities.map((act, i) => (
            <div
              key={i}
              className="p-3.5 rounded-2xl bg-white border border-emerald-200/80 text-xs text-slate-700 flex items-start gap-2.5 shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{act}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 9: CÂU HỎI PHẢN TƯ (Mục XXXI) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-indigo-600" />
          <span>Câu hỏi để em tự suy ngẫm</span>
        </h3>
        <div className="space-y-2 pt-1">
          {career.reflectionQuestions.map((q, i) => (
            <p
              key={i}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 italic font-medium"
            >
              “{q}”
            </p>
          ))}
        </div>
      </div>

      {/* CAREER INTEREST ACTION (Mục XXXIV) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <h3 className="text-sm sm:text-base font-bold text-slate-900">
          Sau khi đọc thông tin, em muốn làm gì?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'explore_more' as const, label: '1. Muốn tìm hiểu thêm', desc: 'Nghề này khiến em tò mò và muốn khám phá sâu hơn' },
            { id: 'unsure' as const, label: '2. Chưa chắc', desc: 'Em cần thêm thời gian quan sát và trải nghiệm' },
            { id: 'explore_others_first' as const, label: '3. Có lẽ muốn khám phá nghề khác trước', desc: 'Hiện tại em chưa cảm thấy hứng thú lắm' }
          ].map((item) => {
            const isSelected = selectedPreference === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPreference(item.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${
                  isSelected
                    ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-300 text-sky-950 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="font-bold text-xs block">{item.label}</span>
                <span className="text-[11px] text-slate-500 block leading-tight">{item.desc}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-400 italic">
          * Lựa chọn phản hồi này được lưu vào hồ sơ của em và hoàn toàn không làm thay đổi điểm số Holland.
        </p>
      </div>

      {/* CTA CAREER DETAIL (Mục XXXII) */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold">
            Tiếp tục hành trình tìm hiểu của em
          </h3>
          <p className="text-xs text-slate-300">
            Chọn bước tiếp theo phù hợp với mong muốn của em hôm nay:
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          {/* BUTTON 1: Thử trải nghiệm nghề */}
          <button
            type="button"
            onClick={handleGoToMission}
            className="w-full sm:w-auto px-6 py-3.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-600/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>THỬ TRẢI NGHIỆM NGHỀ</span>
          </button>

          {/* BUTTON 2: Lưu vào danh sách muốn khám phá */}
          <button
            type="button"
            onClick={handleToggleBookmark}
            className="w-full sm:w-auto px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4 text-sky-400" /> : <Bookmark className="w-4 h-4" />}
            <span>{isSaved ? 'ĐÃ LƯU (BẤM ĐỂ BỎ LƯU)' : 'LƯU VÀO DANH SÁCH MUỐN KHÁM PHÁ'}</span>
          </button>

          {/* BUTTON 3: Hỏi Trợ lý AI về nghề này */}
          <button
            type="button"
            onClick={() => onRouteChange('assistant')}
            className="w-full sm:w-auto px-5 py-3.5 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 hover:text-white rounded-xl text-xs font-semibold border border-indigo-400/40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Bot className="w-4 h-4 text-indigo-300" />
            <span>HỎI TRỢ LÝ AI</span>
          </button>

          {/* BUTTON 4: Khám phá nghề khác */}
          <button
            type="button"
            onClick={() => onRouteChange('careers')}
            className="w-full sm:w-auto px-5 py-3.5 bg-transparent hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>KHÁM PHÁ NGHỀ KHÁC</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* DISCLAIMER CUỐI TRANG (Mục XLV) */}
      <div className="p-4 rounded-2xl bg-slate-100/80 border border-slate-200 text-xs text-slate-600 leading-relaxed text-center space-y-1">
        <p className="font-semibold text-slate-800">
          Kết quả chỉ phục vụ khám phá và tham khảo, không phải kết luận nghề nghiệp.
        </p>
        <p className="text-[11px] text-slate-500">
          Thông tin nghề giúp em hiểu thêm về công việc; không có một nghề duy nhất được xác định từ kết quả trắc nghiệm.
        </p>
      </div>
    </div>
  );
};
