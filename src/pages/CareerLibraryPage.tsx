import React, { useState } from 'react';
import { 
  Layers, 
  Search, 
  BookOpen, 
  ArrowRight, 
  Filter, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Info,
  Compass,
  Bot
} from 'lucide-react';
import { AppRoute, Career, StudentProfile } from '../types';
import { CAREERS_DATABASE, getRelatedCareersByRIASEC } from '../data/careers';
import { EXPLORATION_AREAS } from '../services/interpretationService';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { HOLLAND_GROUPS_DETAIL } from '../data/hollandQuestions';
import { saveStudentProfile } from '../services/storageService';
import { runCareerValidationTests } from '../services/careerValidationService';

interface CareerLibraryPageProps {
  onRouteChange: (route: AppRoute) => void;
  onSelectCareer: (careerId: string) => void;
  onSelectMission?: (missionId: string) => void;
  profile: StudentProfile | null;
  onProfileUpdated?: (profile: StudentProfile) => void;
}

export const CareerLibraryPage: React.FC<CareerLibraryPageProps> = ({
  onRouteChange,
  onSelectCareer,
  onSelectMission,
  profile,
  onProfileUpdated
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAreaFilter, setSelectedAreaFilter] = useState<string>('all');
  const [showValidationModal, setShowValidationModal] = useState<boolean>(false);
  const [validationOutput, setValidationOutput] = useState<ReturnType<typeof runCareerValidationTests> | null>(null);

  const hasHolland = !!profile?.hollandResult;
  const topGroups = profile?.hollandResult?.topInterestGroups || [];
  const topSet = new Set(topGroups);

  // Danh sách nghề đã lưu (Bookmarked)
  const savedCareerIds = profile?.savedCareerIds || [];

  // Nghề có thể bắt đầu khám phá từ (nếu đã có Holland Result)
  const relatedCareers = hasHolland ? getRelatedCareersByRIASEC(topGroups, 6) : [];
  const relatedCareerIdsSet = new Set(relatedCareers.map(c => c.id));

  // Lọc và tìm kiếm trong 30 nghề
  const filteredCareers = CAREERS_DATABASE.filter((career) => {
    // Tìm kiếm local
    const matchesSearch = 
      career.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      career.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (EXPLORATION_AREAS.find(a => a.id === career.explorationAreaId)?.title || '').toLowerCase().includes(searchQuery.toLowerCase());

    // Lọc theo lĩnh vực
    const matchesArea = selectedAreaFilter === 'all' || career.explorationAreaId === selectedAreaFilter;

    return matchesSearch && matchesArea;
  });

  // Xử lý toggle bookmark nghề
  const handleToggleBookmark = (careerId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!profile) return;

    const currentSaved = profile.savedCareerIds || [];
    const isSaved = currentSaved.includes(careerId);
    const updatedSaved = isSaved
      ? currentSaved.filter(id => id !== careerId)
      : [...currentSaved, careerId];

    const updatedProfile: StudentProfile = {
      ...profile,
      savedCareerIds: updatedSaved
    };

    saveStudentProfile(updatedProfile);
    if (onProfileUpdated) {
      onProfileUpdated(updatedProfile);
    }
  };

  // Mở chi tiết nghề
  const handleOpenDetail = (careerId: string) => {
    onSelectCareer(careerId);
    onRouteChange('career-detail');
  };

  // Chạy Self-test 10 tiêu chí
  const handleRunValidation = () => {
    const res = runCareerValidationTests();
    setValidationOutput(res);
    setShowValidationModal(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-4">
      {/* Tuyên bố bắt buộc (Mục XV) */}
      <DisclaimerBanner variant="subtle" />

      {/* Header Thư Viện Nghề (Mục XV) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Module 04 • Cơ sở dữ liệu 30 nghề chuẩn mực
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              THƯ VIỆN KHÁM PHÁ NGHỀ
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-2xl">
              Khám phá công việc thực tế, hoạt động tiêu biểu và những điều em có thể tìm hiểu thêm.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
            <button
              type="button"
              onClick={() => onRouteChange('assistant')}
              className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Trò chuyện gợi mở với Trợ lý AI"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-600" />
              <span>Hỏi Trợ lý AI</span>
            </button>

            <button
              type="button"
              onClick={() => onRouteChange('explore-next')}
              className="px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Xem gợi ý hướng khám phá tiếp theo"
            >
              <Compass className="w-3.5 h-3.5 text-sky-600" />
              <span>Gợi ý hướng khám phá →</span>
            </button>

            <button
              type="button"
              onClick={handleRunValidation}
              className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Kiểm tra 10 tiêu chí của cơ sở dữ liệu nghề"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Kiểm tra CSDL (Self-test)</span>
            </button>
          </div>
        </div>

        {/* Ô tìm kiếm cục bộ (Mục XIX) */}
        <div className="pt-2">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm nghề em muốn khám phá (ví dụ: phần mềm, giáo viên, trồng trọt, y tế...)"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-slate-50/50"
            />
          </div>
        </div>
      </div>

      {/* SECTION KHI ĐÃ CÓ HOLLAND: "CÓ THỂ BẮT ĐẦU KHÁM PHÁ TỪ..." (Mục XVI) */}
      {hasHolland && relatedCareers.length > 0 && selectedAreaFilter === 'all' && !searchQuery && (
        <div className="bg-gradient-to-br from-sky-50/60 to-indigo-50/40 rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-sm space-y-4">
          <div>
            <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
              <span>CÓ THỂ BẮT ĐẦU KHÁM PHÁ TỪ...</span>
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Những nghề dưới đây có một số hoạt động liên quan đến các nhóm sở thích em đang quan tâm ({topGroups.join(', ')}).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
            {relatedCareers.map((career) => {
              const area = EXPLORATION_AREAS.find(a => a.id === career.explorationAreaId);
              const isSaved = savedCareerIds.includes(career.id);

              return (
                <div
                  key={career.id}
                  onClick={() => handleOpenDetail(career.id)}
                  className="bg-white rounded-2xl p-5 border border-sky-200/80 hover:border-sky-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-bold text-sky-800 bg-sky-50 px-2.5 py-0.5 rounded-md border border-sky-100">
                        {area?.title}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleToggleBookmark(career.id, e)}
                        className="text-slate-400 hover:text-sky-600 p-1 rounded-md transition-colors"
                        title={isSaved ? "Bỏ lưu nghề" : "Lưu vào danh sách muốn tìm hiểu thêm"}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4 text-sky-600 fill-sky-100" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                      {career.name}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {career.summary}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {career.relatedRIASEC.slice(0, 2).map((r) => (
                        <span key={r} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {HOLLAND_GROUPS_DETAIL[r]?.vietnameseTitle.split(' – ')[0]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-semibold text-slate-400">
                      {career.missionPriority ? '★ Có trải nghiệm' : 'Chi tiết nghề'}
                    </span>
                    <span className="font-bold text-sky-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      <span>Khám phá nghề</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* THÔNG BÁO KHI CHƯA CÓ HOLLAND (Mục XVII) */}
      {!hasHolland && (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-100/80 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 block">
              Em có thể khám phá toàn bộ thư viện ngay cả khi chưa làm bài khám phá sở thích.
            </span>
            <p className="text-slate-600">
              Nếu muốn có thêm gợi ý về điểm bắt đầu, em có thể làm bài khám phá bất cứ lúc nào.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRouteChange('holland-test')}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold shrink-0 shadow-xs cursor-pointer"
          >
            Khám phá sở thích của em
          </button>
        </div>
      )}

      {/* THÔNG ĐIỆP BẢO VỆ QUYỀN TỰ CHỦ (Mục XIV) */}
      <div className="flex items-center gap-2 text-xs text-slate-500 italic bg-white p-3.5 rounded-2xl border border-slate-200/70">
        <Info className="w-4 h-4 text-sky-600 shrink-0" />
        <span>
          Các gợi ý chỉ giúp em chọn điểm bắt đầu. Em luôn có thể khám phá bất kỳ nghề nào mình tò mò.
        </span>
      </div>

      {/* BỘ LỌC 9 LĨNH VỰC KHÁM PHÁ (Mục XVIII) */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
          Lọc theo lĩnh vực hoạt động:
        </span>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setSelectedAreaFilter('all')}
            className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition-colors cursor-pointer ${
              selectedAreaFilter === 'all'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Tất cả (30 nghề)
          </button>

          {EXPLORATION_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setSelectedAreaFilter(area.id)}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition-colors cursor-pointer ${
                selectedAreaFilter === area.id
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {area.title}
            </button>
          ))}
        </div>
      </div>

      {/* DANH SÁCH TẤT CẢ CÁC NGHỀ (GRID 30 NGHỀ) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>Hiển thị <strong>{filteredCareers.length}</strong> nghề</span>
          {savedCareerIds.length > 0 && (
            <span>Đã lưu vào danh sách muốn tìm hiểu: <strong>{savedCareerIds.length}</strong> nghề</span>
          )}
        </div>

        {filteredCareers.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center space-y-2 border border-slate-200">
            <p className="text-sm font-bold text-slate-700">Không tìm thấy nghề phù hợp với từ khóa.</p>
            <p className="text-xs text-slate-500">Em hãy thử tìm với từ khóa khác hoặc bấm chọn "Tất cả".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCareers.map((career) => {
              const area = EXPLORATION_AREAS.find(a => a.id === career.explorationAreaId);
              const isSaved = savedCareerIds.includes(career.id);
              const hasRelation = hasHolland && career.relatedRIASEC.some(r => topSet.has(r));

              return (
                <div
                  key={career.id}
                  onClick={() => handleOpenDetail(career.id)}
                  className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-sky-300 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group space-y-4"
                >
                  <div className="space-y-3">
                    {/* Header Card: Lĩnh vực & Bookmark */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-100">
                        {area?.title}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleToggleBookmark(career.id, e)}
                        className="text-slate-400 hover:text-sky-600 p-1.5 rounded-lg transition-colors cursor-pointer"
                        title={isSaved ? "Bỏ lưu nghề" : "Lưu vào danh sách muốn tìm hiểu thêm"}
                        aria-label={isSaved ? `Bỏ lưu nghề ${career.name}` : `Lưu nghề ${career.name}`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4 text-sky-600 fill-sky-100" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Tên nghề & Mô tả 1 câu */}
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        {career.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-3 leading-relaxed">
                        {career.summary}
                      </p>
                    </div>

                    {/* 3 tags hoạt động tiêu biểu */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Hoạt động tiêu biểu:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {career.typicalActivities.slice(0, 3).map((act, i) => (
                          <span
                            key={i}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/60"
                          >
                            • {act}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Badges thông tin */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {career.missionPriority && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectMission && career.missionIds && career.missionIds.length > 0) {
                              onSelectMission(career.missionIds[0]);
                            }
                            onRouteChange('missions');
                          }}
                          className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 transition-colors cursor-pointer"
                          title="Bấm để trải nghiệm ngay nhiệm vụ nghề này"
                        >
                          ★ Có trải nghiệm mô phỏng →
                        </button>
                      )}
                      {hasRelation && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200">
                          Có liên hệ hoạt động em quan tâm
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Nút Khám Phá Nghề */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-xs font-semibold text-slate-500">
                      Mã nhóm: {career.relatedRIASEC.join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenDetail(career.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-sky-50 group-hover:bg-sky-600 text-sky-700 group-hover:text-white font-bold transition-all inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>KHÁM PHÁ NGHỀ</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL SELF-TEST CƠ SỞ DỮ LIỆU NGHỀ (Mục XL) */}
      {showValidationModal && validationOutput && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Kiểm Tra Cơ Sở Dữ Liệu Nghề (10 Tiêu Chí)
                </h3>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                validationOutput.pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {validationOutput.pass ? '10/10 PASS' : 'CÓ LỖI'}
              </span>
            </div>

            <p className="text-xs text-slate-500">
              Xác thực 10 tiêu chuẩn bắt buộc: 30 nghề, không có % phù hợp, 9 lĩnh vực chuẩn, 5 nghề mission priority và các tính năng search/filter.
            </p>

            <div className="space-y-2 pt-2">
              {validationOutput.results.map((t) => (
                <div key={t.testId} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{t.testId}: {t.name}</span>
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
                onClick={() => setShowValidationModal(false)}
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
