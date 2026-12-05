import React from 'react';
import { Compass, Sparkles, BookOpen, Bookmark, ArrowRightLeft } from 'lucide-react';
import { ResearchAggregations } from '../../types/research';
import { CAREERS_DATABASE } from '../../data/careers';

interface ExplorationAreaAnalyticsProps {
  aggregations: ResearchAggregations;
}

const EXPLORATION_AREAS_META: Record<string, string> = {
  technology_engineering: 'Kỹ thuật & Công nghệ',
  science_research: 'Khoa học & Nghiên cứu',
  creative_media: 'Sáng tạo & Truyền thông',
  education_social: 'Giáo dục & Xã hội',
  health_community: 'Y tế & Cộng đồng',
  business_management: 'Kinh doanh & Quản trị',
  agriculture_environment: 'Nông nghiệp & Môi trường',
  tourism_service: 'Du lịch & Dịch vụ',
  administration_operations: 'Hành chính & Vận hành'
};

export const ExplorationAreaAnalytics: React.FC<ExplorationAreaAnalyticsProps> = ({ aggregations }) => {
  const {
    studentSelectedAreasCount,
    systemSuggestedAreasCount,
    savedCareersCount,
    totalStudents
  } = aggregations;

  const areaKeys = Object.keys(EXPLORATION_AREAS_META);

  // Tìm giá trị max để scale biểu đồ
  const maxSelected = Math.max(...Object.values(studentSelectedAreasCount), 1);
  const maxSuggested = Math.max(...Object.values(systemSuggestedAreasCount), 1);
  const maxComparison = Math.max(maxSelected, maxSuggested, 1);

  // Sắp xếp các nghề được lưu nhiều nhất (Section XVII)
  const sortedSavedCareers = Object.entries(savedCareersCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="border-b border-slate-200/80 pb-4">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Compass className="w-5 h-5 text-sky-600" />
          <span>PHÂN TÍCH LĨNH VỰC KHÁM PHÁ & NGHỀ QUAN TÂM</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
          So sánh ý muốn chủ động của học sinh với gợi ý thuật toán khởi đầu từ mô hình RIASEC, đồng thời theo dõi các nghề được lưu nhiều.
        </p>
      </div>

      {/* 2 Khối Độc Lập: Học sinh chủ động chọn vs Hệ thống gợi ý (Section XIV & XV) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Khối 1: LĨNH VỰC HỌC SINH CHỦ ĐỘNG CHỌN (Section XIV) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span>Lĩnh Vực Học Sinh Muốn Khám Phá</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Dữ liệu thuần túy từ <code>studentSelectedAreaIds</code> (không trộn gợi ý hệ thống).
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
              Chủ động
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {areaKeys.map(areaId => {
              const count = studentSelectedAreasCount[areaId] || 0;
              const title = EXPLORATION_AREAS_META[areaId];
              const pct = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
              const barWidth = Math.round((count / maxSelected) * 100);

              return (
                <div key={areaId} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{title}</span>
                    <span className="font-mono font-bold text-sky-700 text-[11px]">
                      {count} lượt ({pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-lg h-3 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-lg transition-all"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Khối 2: LĨNH VỰC ỨNG DỤNG GỢI Ý LÀM ĐIỂM BẮT ĐẦU (Section XV) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-indigo-600" />
                <span>Gợi Ý Làm Điểm Khởi Đầu (Hệ Thống)</span>
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Dựa trên <code>suggestedAreaIds</code> (tuyệt đối không gọi là “lĩnh vực phù hợp”).
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Thuật toán
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {areaKeys.map(areaId => {
              const count = systemSuggestedAreasCount[areaId] || 0;
              const title = EXPLORATION_AREAS_META[areaId];
              const pct = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
              const barWidth = Math.round((count / maxSuggested) * 100);

              return (
                <div key={areaId} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{title}</span>
                    <span className="font-mono font-bold text-indigo-700 text-[11px]">
                      {count} gợi ý ({pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-lg h-3 overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-lg transition-all"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* BIỂU ĐỒ SO SÁNH TRỰC DIỆN (Section XVI) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-slate-700" />
              <span>So Sánh Lựa Chọn Chủ Động vs Gợi Ý Khởi Đầu Theo Lĩnh Vực</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Mục tiêu nghiên cứu: quan sát khoảng cách giữa sở thích tự phát và gợi ý có cơ sở Holland. 
              <strong> Không kết luận “hệ thống đúng/sai”.</strong>
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="w-3 h-3 rounded-xs bg-sky-500 inline-block" />
              Học sinh chủ động chọn
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="w-3 h-3 rounded-xs bg-indigo-500 inline-block" />
              Gợi ý hệ thống
            </span>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          {areaKeys.map(areaId => {
            const studentCount = studentSelectedAreasCount[areaId] || 0;
            const systemCount = systemSuggestedAreasCount[areaId] || 0;
            const title = EXPLORATION_AREAS_META[areaId];

            const studentWidth = Math.round((studentCount / maxComparison) * 100);
            const systemWidth = Math.round((systemCount / maxComparison) * 100);

            return (
              <div key={areaId} className="space-y-1.5 p-3 rounded-xl bg-slate-50/70 border border-slate-200/60">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span>{title}</span>
                  <span className="text-[11px] font-mono text-slate-500">
                    Chủ động: <strong className="text-sky-700">{studentCount}</strong> • Gợi ý: <strong className="text-indigo-700">{systemCount}</strong>
                  </span>
                </div>

                <div className="space-y-1">
                  {/* Thanh học sinh chọn */}
                  <div className="w-full bg-slate-200/70 rounded-md h-2.5 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-md transition-all"
                      style={{ width: `${studentWidth}%` }}
                    />
                  </div>
                  {/* Thanh gợi ý hệ thống */}
                  <div className="w-full bg-slate-200/70 rounded-md h-2.5 overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-md transition-all"
                      style={{ width: `${systemWidth}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION XVII: CÁC NGHỀ ĐƯỢC LƯU NHIỀU */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-emerald-600" />
              <span>Nghề Học Sinh Muốn Tìm Hiểu Thêm (Saved Careers)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Thống kê các nghề học sinh chủ động bấm “Lưu nghề”. Tuyệt đối không suy diễn “Nghề phổ biến nhất = nghề phù hợp nhất”.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            Tổng nghề được quan tâm: {Object.keys(savedCareersCount).length} nghề
          </span>
        </div>

        {sortedSavedCareers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {sortedSavedCareers.map(([careerId, count]) => {
              const careerInfo = CAREERS_DATABASE.find(c => c.id === careerId);
              const name = careerInfo?.name || careerId;
              const areaName = EXPLORATION_AREAS_META[careerInfo?.explorationAreaId || ''] || 'Lĩnh vực khác';

              return (
                <div key={careerId} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {areaName}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mt-1 line-clamp-2">
                      {name}
                    </h4>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Lượt lưu:</span>
                    <span className="font-mono font-extrabold text-emerald-700 text-sm">
                      {count}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 rounded-2xl">
            Chưa có ghi nhận nghề được lưu trong bộ lọc hiện tại.
          </div>
        )}
      </div>
    </div>
  );
};
