import React, { useState } from 'react';
import { Filter, RotateCcw, Search, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { ResearchFilterState } from '../../types/research';
import { HollandCategory } from '../../types';

interface ResearchFiltersProps {
  filters: ResearchFilterState;
  onFilterChange: (newFilters: ResearchFilterState) => void;
  onResetFilters: () => void;
}

export const ResearchFilters: React.FC<ResearchFiltersProps> = ({
  filters,
  onFilterChange,
  onResetFilters
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = Boolean(
    filters.careerId ||
    filters.missionId ||
    filters.hollandGroup ||
    filters.explorationAreaId ||
    (filters.reflectionCompleteness && filters.reflectionCompleteness !== 'all') ||
    (filters.missionCompleted && filters.missionCompleted !== 'all') ||
    (filters.actionPlanStatus && filters.actionPlanStatus !== 'all') ||
    filters.startDate ||
    filters.endDate ||
    filters.searchQuery
  );

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-4">
      {/* Hàng trên: Thanh tìm kiếm & Nút mở rộng bộ lọc */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.searchQuery || ''}
            onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
            placeholder="Tìm theo mã học sinh (HS-XXXX), nghề nghiệp hoặc từ khóa..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-2xs"
          >
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Bộ lọc chi tiết</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-sky-600 inline-block" />
            )}
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>XÓA BỘ LỌC</span>
            </button>
          )}
        </div>
      </div>

      {/* Panel Bộ Lọc Chi Tiết (Có thể thu gọn) */}
      {isExpanded && (
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs animate-in fade-in duration-150">
          {/* Lọc theo Nhóm Holland */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Nhóm Holland RIASEC:</label>
            <select
              value={filters.hollandGroup || ''}
              onChange={(e) => onFilterChange({ ...filters, hollandGroup: (e.target.value as HollandCategory) || undefined })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              <option value="">Tất cả các nhóm</option>
              <option value="R">R - Kỹ thuật / Thực hành</option>
              <option value="I">I - Nghiên cứu / Khám phá</option>
              <option value="A">A - Nghệ thuật / Sáng tạo</option>
              <option value="S">S - Xã hội / Hỗ trợ</option>
              <option value="E">E - Quản lý / Thuyết phục</option>
              <option value="C">C - Nghiệp vụ / Tổ chức</option>
            </select>
          </div>

          {/* Lọc theo Nghề Nghiệp */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Nghề quan sát:</label>
            <select
              value={filters.careerId || ''}
              onChange={(e) => onFilterChange({ ...filters, careerId: e.target.value || undefined })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              <option value="">Tất cả các nghề</option>
              <option value="career_it_technician">Kỹ thuật viên CNTT</option>
              <option value="career_teacher">Giáo viên</option>
              <option value="career_community_health_worker">Nhân viên y tế cơ sở</option>
              <option value="career_crop_technician">Kỹ thuật viên trồng trọt</option>
              <option value="career_tour_guide">Hướng dẫn viên du lịch</option>
            </select>
          </div>

          {/* Lọc theo Độ Đầy Đủ Phản Tư */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Độ đầy đủ phản tư:</label>
            <select
              value={filters.reflectionCompleteness || 'all'}
              onChange={(e) => onFilterChange({ ...filters, reflectionCompleteness: e.target.value as any })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              <option value="all">Tất cả bản ghi</option>
              <option value="pair">Có đủ cặp Trước - Sau</option>
              <option value="before_only">Chỉ có phản tư Trước</option>
              <option value="after_only">Chỉ có phản tư Sau</option>
            </select>
          </div>

          {/* Lọc theo Trạng Thái Kế Hoạch Hành Động */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Kế hoạch hành động:</label>
            <select
              value={filters.actionPlanStatus || 'all'}
              onChange={(e) => onFilterChange({ ...filters, actionPlanStatus: e.target.value as any })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              <option value="all">Tất cả học sinh</option>
              <option value="created">Đã thiết lập kế hoạch 2 tuần</option>
              <option value="not_created">Chưa thiết lập kế hoạch</option>
              <option value="has_completed_action">Có mục tiêu đã hoàn thành</option>
            </select>
          </div>

          {/* Lọc Từ Ngày */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Từ ngày:</label>
            <input
              type="date"
              value={filters.startDate || ''}
              onChange={(e) => onFilterChange({ ...filters, startDate: e.target.value || undefined })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            />
          </div>

          {/* Lọc Đến Ngày */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Đến ngày:</label>
            <input
              type="date"
              value={filters.endDate || ''}
              onChange={(e) => onFilterChange({ ...filters, endDate: e.target.value || undefined })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            />
          </div>

          {/* Lọc theo Trải Nghiệm Mission */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 block">Trải nghiệm nhiệm vụ:</label>
            <select
              value={filters.missionCompleted || 'all'}
              onChange={(e) => onFilterChange({ ...filters, missionCompleted: e.target.value as any })}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-slate-800"
            >
              <option value="all">Tất cả</option>
              <option value="yes">Đã hoàn thành ít nhất 1 mission</option>
              <option value="no">Chưa hoàn thành mission nào</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};
