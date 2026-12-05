import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle2, 
  Info,
  Layers,
  Database
} from 'lucide-react';
import { DataQualityReport } from '../../types/research';

interface DataQualityPanelProps {
  report: DataQualityReport;
}

export const DataQualityPanel: React.FC<DataQualityPanelProps> = ({ report }) => {
  const {
    totalRecords,
    uniqueStudentCodes,
    validHollandCount,
    validMissionsCount,
    validReflectionsCount,
    issues,
    checkedAt
  } = report;

  const errors = issues.filter(i => i.severity === 'error');
  const warnings = issues.filter(i => i.severity === 'warning');
  const infos = issues.filter(i => i.severity === 'info');

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>KIỂM TRA CHẤT LƯỢNG DỮ LIỆU (DATA QUALITY VALIDATION)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Tự động rà soát tính toàn vẹn của mã học sinh, thang điểm Holland (6-30), điểm hứng thú (1-5) và tính đồng bộ giữa các lượt trải nghiệm.
          </p>
        </div>

        <div className="text-[11px] font-mono text-slate-400">
          Rà soát lúc: {new Date(checkedAt).toLocaleTimeString('vi-VN')}
        </div>
      </div>

      {/* Cam kết Không tự ý sửa ngầm dữ liệu (Section LXVIII) */}
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
        ★ <strong>Nguyên tắc bảo toàn dữ liệu gốc (Section LXVIII):</strong> Khi phát hiện bất thường hoặc trùng lặp, hệ thống 
        <strong> chỉ cảnh báo minh bạch cho nhà nghiên cứu chứ tuyệt đối không âm thầm tự động chỉnh sửa hay xóa dữ liệu gốc</strong>.
      </div>

      {/* 4 Thẻ trạng thái kiểm tra (Section LXIX) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold">
            {uniqueStudentCodes === totalRecords ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            )}
            <span>Mã Học Sinh Duy Nhất</span>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {uniqueStudentCodes} <span className="text-xs font-normal text-slate-400">/ {totalRecords}</span>
          </div>
          <span className="text-[10px] text-slate-400 block">
            {uniqueStudentCodes === totalRecords ? '✓ Không trùng lặp mã' : '⚠ Có mã trùng lặp'}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Hồ Sơ Holland Hợp Lệ</span>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {validHollandCount}
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Điểm chuẩn thang 6–30
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
            <span>Nhiệm Vụ Hợp Lệ</span>
          </div>
          <div className="text-2xl font-black text-teal-700 font-mono">
            {validMissionsCount}
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Đầy đủ Career/Mission ID
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" />
            <span>Phản Tư Hợp Lệ</span>
          </div>
          <div className="text-2xl font-black text-indigo-700 font-mono">
            {validReflectionsCount}
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Khớp mã nhiệm vụ
          </span>
        </div>
      </div>

      {/* DANH SÁCH CÁC CẢNH BÁO PHÁT HIỆN ĐƯỢC */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center justify-between">
          <span>Nhật Ký Kiểm Tra Chi Tiết ({issues.length} ghi nhận):</span>
          <span className="text-[11px] font-normal text-slate-500">
            Lỗi: {errors.length} • Cảnh báo: {warnings.length} • Lưu ý: {infos.length}
          </span>
        </h4>

        {issues.length === 0 ? (
          <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h5 className="text-sm font-bold text-emerald-900">
              Bộ dữ liệu đạt chuẩn toàn vẹn hoàn hảo!
            </h5>
            <p className="text-xs text-emerald-700">
              Không phát hiện mã trùng lặp, điểm ngoài khoảng hoặc bản ghi phản tư bị khuyết thông tin.
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {issues.map((issue, idx) => {
              const isError = issue.severity === 'error';
              const isWarning = issue.severity === 'warning';

              return (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                    isError
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : isWarning
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {isError ? (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : isWarning ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  )}

                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[11px] px-1.5 py-0.5 rounded-md bg-white/70 border border-current">
                        {issue.studentCode}
                      </span>
                      <span className="font-semibold text-[11px] uppercase tracking-wide">
                        {issue.type}
                      </span>
                    </div>
                    <p className="leading-relaxed">{issue.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
