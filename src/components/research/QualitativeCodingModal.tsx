import React, { useState, useEffect } from 'react';
import { X, Tag, Check, Save, Trash2, Info, BookOpen } from 'lucide-react';
import { 
  ResearchMissionReflection, 
  QualitativeCode,
  PREDEFINED_QUALITATIVE_CATEGORIES 
} from '../../types/research';

interface QualitativeCodingModalProps {
  isOpen: boolean;
  onClose: () => void;
  reflection: ResearchMissionReflection | null;
  existingCode?: QualitativeCode;
  onSaveCode: (code: QualitativeCode) => void;
  onDeleteCode?: (reflectionId: string) => void;
}

export const QualitativeCodingModal: React.FC<QualitativeCodingModalProps> = ({
  isOpen,
  onClose,
  reflection,
  existingCode,
  onSaveCode,
  onDeleteCode
}) => {
  const [selectedCodes, setSelectedCodes] = useState<string[]>([]);
  const [researcherNote, setResearcherNote] = useState('');
  const [coderId, setCoderId] = useState('NCV_01');

  useEffect(() => {
    if (existingCode) {
      setSelectedCodes(existingCode.codes || []);
      setResearcherNote(existingCode.researcherNote || '');
      setCoderId(existingCode.coderId || 'NCV_01');
    } else {
      setSelectedCodes([]);
      setResearcherNote('');
      setCoderId('NCV_01');
    }
  }, [existingCode, reflection]);

  if (!isOpen || !reflection) return null;

  const toggleCode = (codeName: string) => {
    if (selectedCodes.includes(codeName)) {
      setSelectedCodes(selectedCodes.filter(c => c !== codeName));
    } else {
      setSelectedCodes([...selectedCodes, codeName]);
    }
  };

  const handleSave = () => {
    const codeRecord: QualitativeCode = {
      id: existingCode?.id || `code_${Date.now()}`,
      reflectionId: reflection.id,
      studentCode: reflection.studentCode,
      missionId: reflection.missionId,
      careerId: reflection.careerId,
      codes: selectedCodes,
      researcherNote: researcherNote.trim() || undefined,
      coderId: coderId.trim() || 'NCV_01',
      codedAt: new Date().toISOString()
    };
    onSaveCode(codeRecord);
    onClose();
  };

  const handleDelete = () => {
    if (onDeleteCode && existingCode) {
      onDeleteCode(reflection.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* Header Modal */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                Mã hóa thủ công • {reflection.studentCode}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                {reflection.careerName || reflection.careerId}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mt-2">
              Mã Hóa Dữ Liệu Định Tính (Qualitative Coding)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Dành riêng cho nhóm nghiên cứu phân loại chủ đề nhận thức. Hoàn toàn thủ công, không dùng AI chấm điểm.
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

        {/* Cảnh báo Section XXX */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          ★ <strong>Lưu ý:</strong> Các mã (codes) này dùng để phân tích nội dung học thuật, <strong>tuyệt đối không dùng để xếp loại học sinh</strong>, tính năng lực hay tạo chỉ số tương thích nghề nghiệp.
        </div>

        {/* Nội dung phản tư gốc của học sinh */}
        <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-2 text-xs">
          <div>
            <span className="font-bold text-slate-700">Trước trải nghiệm:</span>
            <p className="text-slate-600 italic mt-0.5">
              {reflection.before || '(Chưa ghi nhận)'}
            </p>
          </div>
          <div className="pt-2 border-t border-slate-200/60">
            <span className="font-bold text-slate-700">Sau trải nghiệm:</span>
            <p className="text-slate-900 font-medium italic mt-0.5">
              {reflection.after || '(Chưa ghi nhận)'}
            </p>
          </div>
        </div>

        {/* 9 DANH MỤC MÃ HÓA ĐỊNH TÍNH (Section XXIX) */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
            Chọn các chủ đề nhận thức ghi nhận được (Multiple codes):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PREDEFINED_QUALITATIVE_CATEGORIES.map(cat => {
              const isSelected = selectedCodes.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCode(cat)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-left flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat}</span>
                  {isSelected && <Check className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ghi chú của nhà nghiên cứu & Mã Coder (Section XXIX, XXXII) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1 space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Mã người mã hóa (Coder ID):
            </label>
            <input
              type="text"
              value={coderId}
              onChange={(e) => setCoderId(e.target.value)}
              placeholder="NCV_01"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Ghi chú phương pháp / nhận định định tính:
            </label>
            <input
              type="text"
              value={researcherNote}
              onChange={(e) => setResearcherNote(e.target.value)}
              placeholder="Ví dụ: Học sinh thể hiện sự chuyển biến từ góc nhìn kỹ thuật sang góc nhìn giao tiếp..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          {existingCode ? (
            <button
              type="button"
              onClick={handleDelete}
              className="px-4 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa mã hóa này</span>
            </button>
          ) : <div />}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Save className="w-4 h-4" />
              <span>Lưu mã hóa định tính</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
