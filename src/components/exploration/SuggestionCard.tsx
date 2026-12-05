import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Info, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  CheckCircle2, 
  Compass,
  Building2,
  BookmarkCheck
} from 'lucide-react';
import { ExplorationSuggestion, AppRoute, StudentProfile } from '../../types';
import { EXPLORATION_AREAS } from '../../services/interpretationService';
import { CAREERS_DATABASE } from '../../data/careers';
import { getDetailedReasonLines } from '../../services/explorationExplanationService';

interface SuggestionCardProps {
  suggestion: ExplorationSuggestion;
  onRouteChange: (route: AppRoute) => void;
  onSelectCareer: (careerId: string) => void;
  onSelectMission?: (missionId: string) => void;
  profile: StudentProfile | null;
  topInterestGroups?: string[];
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({
  suggestion,
  onRouteChange,
  onSelectCareer,
  onSelectMission,
  profile,
  topInterestGroups = []
}) => {
  const [showReasons, setShowReasons] = useState(false);

  const area = EXPLORATION_AREAS.find(a => a.id === suggestion.areaId);
  const detailedReasons = getDetailedReasonLines(
    suggestion.evidence,
    area?.relatedGroups || [],
    (profile?.hollandResult?.topInterestGroups || []) as any
  );

  // Lấy dữ liệu nghề ví dụ
  const careers = suggestion.relatedCareers
    .map(id => CAREERS_DATABASE.find(c => c.id === id))
    .filter(Boolean);

  const handleOpenCareer = (careerId: string) => {
    onSelectCareer(careerId);
    onRouteChange('career-detail');
  };

  const handleGoToMission = () => {
    // Nếu có nghề missionPriority trong area, ưu tiên chọn nghề đó
    const priorityCareer = CAREERS_DATABASE.find(
      c => c.explorationAreaId === suggestion.areaId && c.missionPriority === true
    );
    if (priorityCareer && priorityCareer.missionIds && priorityCareer.missionIds.length > 0 && onSelectMission) {
      onSelectMission(priorityCareer.missionIds[0]);
    }
    onRouteChange('missions');
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between space-y-5">
      <div className="space-y-4">
        {/* Header card: Tên lĩnh vực & Chips tín hiệu trung tính */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-100">
              Lĩnh vực khám phá
            </span>

            {suggestion.hasMissionPriorityCareer && (
              <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                ★ Có trải nghiệm mô phỏng
              </span>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {suggestion.areaTitle}
          </h3>

          <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
            {area?.description}
          </p>
        </div>

        {/* Chips lý do vắn tắt (Mục LXI - Không dùng màu xếp hạng hay best match) */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {suggestion.evidence.some(e => e.type === 'student_selected_area') && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
              <span>✓ Em đã chủ động chọn</span>
            </span>
          )}
          {suggestion.evidence.some(e => e.type === 'saved_career') && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200 flex items-center gap-1">
              <span>★ Có nghề em đã lưu</span>
            </span>
          )}
          {suggestion.evidence.some(e => e.type === 'career_explore_more') && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center gap-1">
              <span>● Em muốn tìm hiểu thêm</span>
            </span>
          )}
          {suggestion.evidence.some(e => e.type === 'holland_interest') && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
              <span>◎ Có liên hệ với sở thích</span>
            </span>
          )}
        </div>

        {/* Accordion "Vì sao lĩnh vực này xuất hiện?" (Mục XXIII) */}
        <div className="border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setShowReasons(!showReasons)}
            className="w-full flex items-center justify-between text-xs font-bold text-sky-700 hover:text-sky-900 transition-colors py-1 cursor-pointer"
            aria-expanded={showReasons}
          >
            <span className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              <span>Vì sao lĩnh vực này xuất hiện?</span>
            </span>
            {showReasons ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showReasons && (
            <div className="mt-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs text-slate-700 animate-in fade-in duration-200">
              <p className="font-semibold text-slate-900">
                Lĩnh vực “{suggestion.areaTitle}” xuất hiện vì:
              </p>
              <ul className="space-y-1.5 pl-1">
                {detailedReasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-500 italic pt-1 border-t border-slate-200/60 leading-tight">
                * Các thông tin trên chỉ giúp chọn điểm bắt đầu để khám phá. Chúng không cho biết em có phù hợp với lĩnh vực này hay không.
              </p>
            </div>
          )}
        </div>

        {/* Một vài nghề em có thể xem thử (Mục XXV - KHÔNG gọi là nghề phù hợp) */}
        {careers.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Một vài nghề em có thể xem thử:
            </span>
            <div className="space-y-1.5">
              {careers.map((c: any) => (
                <div
                  key={c.id}
                  onClick={() => handleOpenCareer(c.id)}
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200/70 hover:border-sky-300 transition-colors cursor-pointer flex items-center justify-between text-xs group"
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600" />
                    <span className="font-semibold text-slate-800 group-hover:text-sky-900">
                      {c.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-sky-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    <span>Xem nghề</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hành động gợi ý thực tế (Mục XLVII) */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Hoạt động em có thể thử:
          </span>
          <ul className="space-y-1 text-xs text-slate-600">
            {suggestion.explorationActions.slice(0, 2).map((act, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-sky-500 font-bold">•</span>
                <span className="leading-relaxed">{act}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action buttons cuối card */}
      <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-2">
        <button
          type="button"
          onClick={() => onRouteChange('careers')}
          className="w-full sm:flex-1 py-2.5 px-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Khám phá lĩnh vực</span>
        </button>

        {suggestion.hasMissionPriorityCareer && (
          <button
            type="button"
            onClick={handleGoToMission}
            className="w-full sm:w-auto py-2.5 px-3 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1"
            title="Thực hiện nhiệm vụ trải nghiệm mô phỏng"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Thử trải nghiệm</span>
          </button>
        )}
      </div>
    </div>
  );
};
