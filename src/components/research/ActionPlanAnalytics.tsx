import React from 'react';
import { 
  FileCheck, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Users, 
  Compass, 
  ShieldCheck, 
  Video, 
  HelpCircle 
} from 'lucide-react';
import { ResearchAggregations } from '../../types/research';

interface ActionPlanAnalyticsProps {
  aggregations: ResearchAggregations;
}

const ACTION_TYPES_META: Record<string, { label: string; desc: string; color: string }> = {
  research: {
    label: 'Tìm hiểu thông tin nghề',
    desc: 'Đọc tài liệu, tra cứu hoạt động đặc trưng và con đường học tập',
    color: 'bg-sky-500'
  },
  interview: {
    label: 'Phỏng vấn / Hỏi người làm nghề',
    desc: 'Trò chuyện với cha mẹ, thầy cô hoặc người đang làm việc thực tế',
    color: 'bg-emerald-500'
  },
  mission: {
    label: 'Thử nhiệm vụ mô phỏng tiếp theo',
    desc: 'Trải nghiệm thêm các tình huống giả lập trong hệ thống',
    color: 'bg-teal-500'
  },
  subject: {
    label: 'Liên hệ môn học THCS',
    desc: 'Tìm hiểu môn học liên quan để bồi dưỡng kiến thức nền tảng',
    color: 'bg-indigo-500'
  },
  video: {
    label: 'Xem video / Quan sát thực tế',
    desc: 'Theo dõi phóng sự hoặc quan sát không gian làm việc ngoài đời',
    color: 'bg-purple-500'
  },
  other: {
    label: 'Mục tiêu cá nhân khác',
    desc: 'Hành động tự chọn do học sinh chủ động đề xuất',
    color: 'bg-amber-500'
  }
};

export const ActionPlanAnalytics: React.FC<ActionPlanAnalyticsProps> = ({ aggregations }) => {
  const {
    actionPlanCreatedCount,
    actionPlanCreatedRate,
    actionTypesCount,
    totalCompletedActions,
    totalPlannedActions,
    totalStudents
  } = aggregations;

  const maxActionTypeCount = Math.max(...Object.values(actionTypesCount), 1);
  const totalActionTypesRegistered = Object.values(actionTypesCount).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="border-b border-slate-200/80 pb-4">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-emerald-600" />
          <span>KẾ HOẠCH HÀNH ĐỘNG CÁ NHÂN (ACTION PLAN ANALYTICS)</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Đo lường mức độ chuyển hóa từ nhận thức sang thiết lập mục tiêu hành động cụ thể trong vòng 2 tuần của học sinh THCS.
        </p>
      </div>

      {/* Cam kết Không xếp hạng học sinh (Section XXXV & XXXVII) */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3 leading-relaxed">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <strong>Quy chuẩn nghiên cứu hành vi (Section XXXV & XXXVII):</strong> Tuyệt đối 
          <strong> không gọi đây là “mức cam kết nghề” và không xếp hạng học sinh</strong> theo số mục tiêu hoàn thành. 
          Kế hoạch 2 tuần là công cụ sư phạm hỗ trợ thói quen tự chủ, không phải bảng chấm điểm thành tích.
        </div>
      </div>

      {/* 3 Thẻ chỉ số tổng quan kế hoạch */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Học Sinh Đã Lập Kế Hoạch</span>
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

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tổng Mục Tiêu Đã Thiết Lập</span>
          <div className="text-3xl font-extrabold text-slate-900 font-mono">
            {totalPlannedActions}
          </div>
          <p className="text-[11px] text-slate-400">
            Trung bình: {actionPlanCreatedCount > 0 ? (totalPlannedActions / actionPlanCreatedCount).toFixed(1) : 0} mục tiêu/HS
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">Mục Tiêu Đã Đánh Dấu Xong</span>
          <div className="text-3xl font-extrabold text-teal-600 font-mono">
            {totalCompletedActions} <span className="text-sm font-normal text-slate-400">/ {totalPlannedActions}</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Tỷ lệ tiến độ: {totalPlannedActions > 0 ? Math.round((totalCompletedActions / totalPlannedActions) * 100) : 0}%
          </p>
        </div>
      </div>

      {/* BIỂU ĐỒ PHÂN BỐ CÁC LOẠI HÀNH ĐỘNG ĐƯỢC CHỌN (Section XXXVI) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Phân Bố Loại Hành Động Học Sinh Ưa Thích Chọn (Action Types Distribution)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Tìm hiểu xu hướng học sinh chọn phương thức khám phá nào sau khi tìm hiểu nghề (đọc tài liệu, phỏng vấn, thử mô phỏng hay học tập môn học).
          </p>
        </div>

        <div className="space-y-4 pt-1">
          {Object.entries(ACTION_TYPES_META).map(([typeKey, meta]) => {
            const count = actionTypesCount[typeKey] || 0;
            const pct = totalActionTypesRegistered > 0 ? Math.round((count / totalActionTypesRegistered) * 100) : 0;
            const barWidth = Math.round((count / maxActionTypeCount) * 100);

            return (
              <div key={typeKey} className="space-y-1.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{meta.label}</span>
                    <p className="text-[11px] text-slate-500">{meta.desc}</p>
                  </div>
                  <span className="font-mono font-bold text-slate-900 text-sm">
                    {count} lượt ({pct}%)
                  </span>
                </div>

                <div className="w-full bg-slate-200/80 rounded-lg h-2.5 overflow-hidden">
                  <div
                    className={`h-full ${meta.color} rounded-lg transition-all`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
