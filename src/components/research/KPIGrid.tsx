import React from 'react';
import { 
  Users, 
  CheckCircle2, 
  Compass, 
  Layers, 
  FileCheck, 
  AlertTriangle,
  Info,
  ArrowRight
} from 'lucide-react';
import { ResearchAggregations } from '../../types/research';

interface KPIGridProps {
  aggregations: ResearchAggregations;
}

export const KPIGrid: React.FC<KPIGridProps> = ({ aggregations }) => {
  const {
    totalStudents,
    hollandCompletedCount,
    hollandCompletedRate,
    missionCompletedStudentCount,
    missionCompletedStudentRate,
    totalMissionsCompleted,
    beforeAfterPairCount,
    beforeAfterPairRate,
    actionPlanCreatedCount,
    actionPlanCreatedRate
  } = aggregations;

  const isSmallSample = totalStudents < 10;

  return (
    <div className="space-y-6">
      {/* Cảnh báo cỡ mẫu nhỏ nếu n < 10 (Section LII) */}
      {isSmallSample && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-800 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Lưu ý về quy mô mẫu nghiên cứu:</p>
            <p className="leading-relaxed">
              Cần thận trọng khi diễn giải tỷ lệ phần trăm với nhóm dữ liệu nhỏ (hiện tại n = {totalStudents} học sinh &lt; 10). Các chỉ số này mang tính chất quan sát bước đầu, chưa áp dụng suy luận thống kê mở rộng.
            </p>
          </div>
        </div>
      )}

      {/* 5 Thẻ KPI cốt lõi: Hiển thị Đủ COUNT + RATE (Section VIII & IX) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* KPI 1: Mã học sinh tham gia */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Mã HS Tham Gia</span>
            <Users className="w-4 h-4 text-sky-600" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold text-slate-900 font-mono">
              {totalStudents}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Định danh ẩn danh HS-XXXX
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Dữ liệu mẫu quan sát</span>
            <span className="font-mono font-semibold text-slate-700">100%</span>
          </div>
        </div>

        {/* KPI 2: Hoàn thành Holland */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Hoàn Thành Holland</span>
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold text-indigo-600 font-mono">
              {hollandCompletedCount} <span className="text-sm font-normal text-slate-400">/ {totalStudents}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all"
                  style={{ width: `${Math.round(hollandCompletedRate * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-indigo-700 font-mono">
                {Math.round(hollandCompletedRate * 100)}%
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Tỷ lệ hoàn thành (30 câu)</span>
          </div>
        </div>

        {/* KPI 3: Đã trải nghiệm ít nhất 1 mission */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Trải Nghiệm Nhiệm Vụ</span>
            <Compass className="w-4 h-4 text-teal-600" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold text-teal-600 font-mono">
              {missionCompletedStudentCount} <span className="text-sm font-normal text-slate-400">/ {totalStudents}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-teal-600 h-full rounded-full transition-all"
                  style={{ width: `${Math.round(missionCompletedStudentRate * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-teal-700 font-mono">
                {Math.round(missionCompletedStudentRate * 100)}%
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Tổng lượt hoàn thành:</span>
            <span className="font-bold font-mono text-slate-700">{totalMissionsCompleted} lượt</span>
          </div>
        </div>

        {/* KPI 4: Có phản tư trước - sau (Section XXIV, LIV) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Cặp Phản Tư Đủ</span>
            <Layers className="w-4 h-4 text-amber-600" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold text-amber-600 font-mono">
              {beforeAfterPairCount} <span className="text-sm font-normal text-slate-400">/ {totalMissionsCompleted}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full transition-all"
                  style={{ width: `${Math.round(beforeAfterPairRate * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-amber-700 font-mono">
                {Math.round(beforeAfterPairRate * 100)}%
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span title="Số cặp có cả văn bản trước và sau chia cho tổng số nhiệm vụ đã hoàn thành">
              Tỷ lệ cặp / tổng lượt mission
            </span>
          </div>
        </div>

        {/* KPI 5: Đã tạo kế hoạch hành động */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Tạo Kế Hoạch 2 Tuần</span>
            <FileCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold text-emerald-600 font-mono">
              {actionPlanCreatedCount} <span className="text-sm font-normal text-slate-400">/ {totalStudents}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full rounded-full transition-all"
                  style={{ width: `${Math.round(actionPlanCreatedRate * 100)}%` }}
                />
              </div>
              <span className="text-xs font-bold text-emerald-700 font-mono">
                {Math.round(actionPlanCreatedRate * 100)}%
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Học sinh thiết lập mục tiêu</span>
          </div>
        </div>
      </div>

      {/* Hành trình tham gia của học sinh (Section LX) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Các Bước Học Sinh Đã Tham Gia (Participation Progression)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Mô tả tỷ lệ học sinh thực hiện tuần tự qua các chặng trong mô hình khám phá (không phải phễu đánh giá hay so sánh thành bại).
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
            <Info className="w-3.5 h-3.5 text-sky-600" />
            <span>Mô tả tiến trình tự nhiên</span>
          </div>
        </div>

        {/* 5 Chặng tiến trình */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          {/* Chặng 1 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase flex items-center justify-between">
              <span>Chặng 1</span>
              <span>100%</span>
            </div>
            <div className="text-sm font-bold text-slate-800">1. Đăng ký mã HS</div>
            <div className="text-2xl font-black text-slate-900 font-mono">{totalStudents}</div>
            <p className="text-[11px] text-slate-500">Khởi tạo mã ẩn danh HS-XXXX</p>
          </div>

          {/* Chặng 2 */}
          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200/80 space-y-2">
            <div className="text-[11px] font-bold text-indigo-600 uppercase flex items-center justify-between">
              <span>Chặng 2</span>
              <span>{Math.round(hollandCompletedRate * 100)}%</span>
            </div>
            <div className="text-sm font-bold text-indigo-950">2. Làm trắc nghiệm Holland</div>
            <div className="text-2xl font-black text-indigo-700 font-mono">{hollandCompletedCount}</div>
            <p className="text-[11px] text-slate-500">Nhận diện tín hiệu RIASEC</p>
          </div>

          {/* Chặng 3 */}
          <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80 space-y-2">
            <div className="text-[11px] font-bold text-teal-600 uppercase flex items-center justify-between">
              <span>Chặng 3</span>
              <span>{Math.round(missionCompletedStudentRate * 100)}%</span>
            </div>
            <div className="text-sm font-bold text-teal-950">3. Trải nghiệm nhiệm vụ</div>
            <div className="text-2xl font-black text-teal-700 font-mono">{missionCompletedStudentCount}</div>
            <p className="text-[11px] text-slate-500">Thử ít nhất 1 mô phỏng nghề</p>
          </div>

          {/* Chặng 4 */}
          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
            <div className="text-[11px] font-bold text-amber-700 uppercase flex items-center justify-between">
              <span>Chặng 4</span>
              <span>{totalMissionsCompleted > 0 ? Math.round(beforeAfterPairRate * 100) : 0}%</span>
            </div>
            <div className="text-sm font-bold text-amber-950">4. Ghi nhận phản tư</div>
            <div className="text-2xl font-black text-amber-700 font-mono">{beforeAfterPairCount}</div>
            <p className="text-[11px] text-slate-500">Cặp phản tư trước - sau hoàn chỉnh</p>
          </div>

          {/* Chặng 5 */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
            <div className="text-[11px] font-bold text-emerald-700 uppercase flex items-center justify-between">
              <span>Chặng 5</span>
              <span>{Math.round(actionPlanCreatedRate * 100)}%</span>
            </div>
            <div className="text-sm font-bold text-emerald-950">5. Kế hoạch hành động</div>
            <div className="text-2xl font-black text-emerald-700 font-mono">{actionPlanCreatedCount}</div>
            <p className="text-[11px] text-slate-500">Thiết lập mục tiêu thực tế 2 tuần</p>
          </div>
        </div>
      </div>
    </div>
  );
};
