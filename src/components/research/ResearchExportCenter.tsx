import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Download, 
  FileJson, 
  BookOpen, 
  ShieldCheck, 
  AlertTriangle,
  Layers,
  FileCheck,
  Compass,
  CheckCircle2
} from 'lucide-react';
import { ResearchStudentRecord } from '../../types/research';
import { 
  exportQuantitativeCsv, 
  exportMissionsCsv, 
  exportReflectionsCsv, 
  exportActionPlansCsv, 
  exportDatasetJson 
} from '../../services/researchExportService';
import { DataDictionaryModal } from './DataDictionaryModal';

interface ResearchExportCenterProps {
  allStudents: ResearchStudentRecord[];
  filteredStudents: ResearchStudentRecord[];
  isFilteredActive: boolean;
}

export const ResearchExportCenter: React.FC<ResearchExportCenterProps> = ({
  allStudents,
  filteredStudents,
  isFilteredActive
}) => {
  const [exportScope, setExportScope] = useState<'all' | 'filtered'>(isFilteredActive ? 'filtered' : 'all');
  const [isDictionaryOpen, setIsDictionaryOpen] = useState(false);
  const [confirmQualitativeDialog, setConfirmQualitativeDialog] = useState(false);

  const activeDataset = exportScope === 'filtered' && isFilteredActive ? filteredStudents : allStudents;
  const isFilteredExport = exportScope === 'filtered' && isFilteredActive;

  const handleExportReflections = () => {
    exportReflectionsCsv(activeDataset, isFilteredExport);
    setConfirmQualitativeDialog(false);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-6">
      {/* Header Export Center */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Download className="w-5 h-5 text-indigo-600" />
            <span>TRUNG TÂM XUẤT DỮ LIỆU NGHIÊN CỨU (RESEARCH EXPORT CENTER)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Xuất dữ liệu độc lập theo 4 tập tin CSV chuẩn hóa (UTF-8 BOM, an toàn Formula Injection) và 1 tệp cấu trúc JSON.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsDictionaryOpen(true)}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors self-start sm:self-auto"
        >
          <BookOpen className="w-4 h-4 text-indigo-600" />
          <span>Bảng Mô Tả Biến (Data Dictionary)</span>
        </button>
      </div>

      {/* Lựa chọn phạm vi xuất (Tất cả vs Đã lọc - Section LXXVII) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
        <div className="space-y-0.5">
          <span className="font-bold text-slate-800 block">Phạm vi xuất dữ liệu:</span>
          <p className="text-slate-500 text-[11px]">
            Hiện có <strong>{allStudents.length}</strong> học sinh trong toàn bộ dữ liệu, 
            và <strong>{filteredStudents.length}</strong> học sinh khớp với bộ lọc đang chọn.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setExportScope('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              exportScope === 'all'
                ? 'bg-slate-800 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Toàn bộ ({allStudents.length})
          </button>
          <button
            type="button"
            disabled={!isFilteredActive}
            onClick={() => setExportScope('filtered')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              exportScope === 'filtered'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Theo bộ lọc ({filteredStudents.length})
          </button>
        </div>
      </div>

      {/* 4 LỰA CHỌN XUẤT CSV (Section XLI - XLV) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* EXPORT 1: Định lượng */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-sky-300 transition-colors space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-700 uppercase tracking-wider flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4 text-sky-600" />
                <span>Dataset Định Lượng</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">research_quantitative.csv</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              Chỉ số tham gia & Điểm RIASEC tổng hợp
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Mỗi dòng là một mã học sinh: Điểm thô R-I-A-S-E-C, sở thích trải rộng, số nhiệm vụ hoàn thành, số cặp phản tư và trạng thái kế hoạch.
            </p>
          </div>

          <button
            type="button"
            onClick={() => exportQuantitativeCsv(activeDataset, isFilteredExport)}
            className="w-full py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Tải CSV Định Lượng ({activeDataset.length} dòng)</span>
          </button>
        </div>

        {/* EXPORT 2: Missions */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-teal-300 transition-colors space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-teal-700 uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-teal-600" />
                <span>Nhiệm Vụ Mô Phỏng</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">research_missions.csv</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              Chi tiết các lượt thực hành nghề
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Mỗi dòng là một lượt hoàn thành nhiệm vụ: Mã nghề, mã nhiệm vụ, mức hứng thú tự báo cáo (1-5 sao), nguyện vọng khám phá và thời gian.
            </p>
          </div>

          <button
            type="button"
            onClick={() => exportMissionsCsv(activeDataset, isFilteredExport)}
            className="w-full py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Tải CSV Nhiệm Vụ Mô Phỏng</span>
          </button>
        </div>

        {/* EXPORT 3: Reflections (Qualitative) */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-amber-300 transition-colors space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-600" />
                <span>Phản Tư Định Tính</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">research_reflections.csv</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              Dữ liệu nhận thức Trước & Sau trải nghiệm
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Toàn bộ văn bản tiếng Việt nguyên bản câu trả lời của học sinh: Suy nghĩ trước, hiểu khác đi sau trải nghiệm, điều bất ngờ và băn khoăn.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmQualitativeDialog(true)}
            className="w-full py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Tải CSV Phản Tư Định Tính</span>
          </button>
        </div>

        {/* EXPORT 4: Action Plans */}
        <div className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-300 transition-colors space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-emerald-600" />
                <span>Kế Hoạch Hành Động</span>
              </span>
              <span className="text-[11px] font-mono text-slate-400">research_action_plans.csv</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              Mục tiêu cá nhân 2 tuần của học sinh
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Mỗi dòng là một mục tiêu hành động: Loại hành động (research, interview, mission, subject...), nghề hướng tới và trạng thái hoàn thành.
            </p>
          </div>

          <button
            type="button"
            onClick={() => exportActionPlansCsv(activeDataset, isFilteredExport)}
            className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Tải CSV Kế Hoạch Hành Động</span>
          </button>
        </div>
      </div>

      {/* EXPORT JSON CẤU TRÚC (Section XLVII) */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <FileJson className="w-4 h-4 text-slate-700" />
            <span>Tệp Cấu Trúc Toàn Diện (research_dataset.json)</span>
          </div>
          <p className="text-xs text-slate-500 max-w-xl">
            Xuất dữ liệu ẩn danh có cấu trúc bao gồm metadata và toàn bộ mảng đối tượng học sinh. Không chứa nhật ký trò chuyện AI (Section XLVIII).
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportDatasetJson(activeDataset, isFilteredExport)}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
        >
          <Download className="w-4 h-4" />
          <span>Xuất tệp JSON</span>
        </button>
      </div>

      {/* Hộp thoại xác nhận trước khi xuất dữ liệu định tính (Section LXXVIII) */}
      {confirmQualitativeDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h4 className="text-base font-extrabold text-slate-900">
                Xác Nhận Xuất Dữ Liệu Phản Tư Định Tính
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                “Dữ liệu này chứa phản tư bằng văn bản của học sinh dưới mã ẩn danh. Chỉ sử dụng cho mục đích nghiên cứu giáo dục đã xác định.”
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmQualitativeDialog(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                HỦY
              </button>

              <button
                type="button"
                onClick={handleExportReflections}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                XUẤT DỮ LIỆU
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Bảng Mô Tả Biến */}
      <DataDictionaryModal
        isOpen={isDictionaryOpen}
        onClose={() => setIsDictionaryOpen(false)}
      />
    </div>
  );
};
