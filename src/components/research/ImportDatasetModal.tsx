import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';
import { ResearchStudentRecord } from '../../types/research';
import { profileToResearchRecord } from '../../services/researchDataService';
import { validateResearchDataset } from '../../services/researchValidationService';
import { StudentProfile } from '../../types';

interface ImportDatasetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmImport: (importedStudents: ResearchStudentRecord[]) => void;
}

export const ImportDatasetModal: React.FC<ImportDatasetModalProps> = ({
  isOpen,
  onClose,
  onConfirmImport
}) => {
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [parsedStudents, setParsedStudents] = useState<ResearchStudentRecord[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setParseError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        setFileContent(text);
        const parsed = JSON.parse(text);

        let studentList: ResearchStudentRecord[] = [];

        // Hỗ trợ cả 2 dạng: mảng StudentProfile/ResearchStudentRecord hoặc object có trường students/profiles
        if (Array.isArray(parsed)) {
          studentList = parsed.map(item => {
            if (item.studentCode && !item.holland && item.hollandResult) {
              return profileToResearchRecord(item as StudentProfile);
            }
            return item as ResearchStudentRecord;
          });
        } else if (parsed && Array.isArray(parsed.students)) {
          studentList = parsed.students;
        } else if (parsed && Array.isArray(parsed.profiles)) {
          studentList = parsed.profiles.map((p: any) => profileToResearchRecord(p));
        } else if (parsed && parsed.studentCode) {
          // File đơn lẻ 1 học sinh
          studentList = [profileToResearchRecord(parsed as StudentProfile)];
        } else {
          throw new Error('Định dạng tệp JSON không khớp với cấu trúc hồ sơ học sinh.');
        }

        setParsedStudents(studentList);
      } catch (err: any) {
        setParseError(err.message || 'Lỗi khi đọc tệp JSON.');
        setParsedStudents([]);
      }
    };
    reader.readAsText(file);
  };

  const validationReport = parsedStudents.length > 0 ? validateResearchDataset(parsedStudents) : null;
  const errorCount = validationReport?.issues.filter(i => i.severity === 'error').length || 0;

  const handleConfirm = () => {
    if (parsedStudents.length > 0) {
      onConfirmImport(parsedStudents);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* Header Modal */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200">
              Nhập dữ liệu phòng máy / thiết bị khác
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-2">
              Nhập Tệp Dữ Liệu Nghiên Cứu (.json)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Tải lên các tệp sao lưu ẩn danh để tổng hợp số liệu của nhiều học sinh trên cùng một Dashboard.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Chọn Tệp */}
        <div className="border-2 border-dashed border-slate-200 hover:border-sky-400 rounded-2xl p-6 text-center space-y-3 bg-slate-50/50 transition-colors">
          <Upload className="w-8 h-8 text-sky-600 mx-auto" />
          <div>
            <label htmlFor="research-json-file" className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer shadow-xs inline-block">
              Chọn tệp JSON từ máy tính
            </label>
            <input
              id="research-json-file"
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
          <p className="text-[11px] text-slate-400">
            Chấp nhận tệp xuất dataset nghiên cứu hoặc tệp sao lưu hồ sơ học sinh (.json)
          </p>
        </div>

        {parseError && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{parseError}</span>
          </div>
        )}

        {/* Xem trước kết quả kiểm tra trước khi nhập (Section LXXXVII) */}
        {validationReport && (
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
            <h4 className="font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-slate-600" />
              <span>Xem Trước Kết Quả Thẩm Định Dữ Liệu:</span>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 block">Tổng bản ghi</span>
                <span className="text-lg font-bold font-mono text-slate-900">{parsedStudents.length}</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 block">Mã duy nhất</span>
                <span className="text-lg font-bold font-mono text-emerald-700">{validationReport.uniqueStudentCodes}</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 block">Holland hợp lệ</span>
                <span className="text-lg font-bold font-mono text-indigo-700">{validationReport.validHollandCount}</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 block">Lỗi phát hiện</span>
                <span className="text-lg font-bold font-mono text-rose-600">{errorCount}</span>
              </div>
            </div>

            {errorCount > 0 && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                ⚠ Phát hiện {errorCount} vấn đề (như trùng mã hoặc thang điểm lệch). Hệ thống sẽ nhập các bản ghi và hiển thị cảnh báo trên Data Quality Panel.
              </div>
            )}
          </div>
        )}

        {/* Action Buttons (Section LXXXVIII) */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
          >
            Hủy
          </button>

          <button
            type="button"
            disabled={parsedStudents.length === 0}
            onClick={handleConfirm}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold cursor-pointer shadow-xs"
          >
            Nhập dữ liệu hợp lệ ({parsedStudents.length} bản ghi)
          </button>
        </div>
      </div>
    </div>
  );
};
