import React, { useState } from 'react';
import { ShieldCheck, Sparkles, KeyRound, Check, AlertCircle, X } from 'lucide-react';
import { generateStudentCode, isValidStudentCode, getStudentProfile, createInitialProfile, saveStudentProfile, setCurrentStudentCode } from '../../services/storageService';
import { MANDATORY_DISCLAIMER_TEXT } from '../../services/careerAiSystemPrompt';

interface StudentCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCode: string | null;
  onCodeSelected: (code: string) => void;
  canDismiss?: boolean;
}

export const StudentCodeModal: React.FC<StudentCodeModalProps> = ({
  isOpen,
  onClose,
  currentCode,
  onCodeSelected,
  canDismiss = true
}) => {
  const [mode, setMode] = useState<'create' | 'enter'>('create');
  const [generatedCode, setGeneratedCode] = useState<string>(() => generateStudentCode());
  const [enteredCode, setEnteredCode] = useState<string>('');
  const [assented, setAssented] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreateNew = () => {
    if (!assented) {
      setErrorMsg('Em hãy đồng ý với nguyên tắc khám phá để tiếp tục nhé.');
      return;
    }

    const code = generatedCode;
    let profile = getStudentProfile(code);
    if (!profile) {
      profile = createInitialProfile(code);
      saveStudentProfile(profile);
    }
    setCurrentStudentCode(code);
    onCodeSelected(code);
    onClose();
  };

  const handleEnterExisting = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = enteredCode.trim().toUpperCase();

    if (!isValidStudentCode(cleanCode)) {
      setErrorMsg('Mã không hợp lệ. Định dạng chuẩn có dạng: HS-XXXX (ví dụ: HS-K7M4).');
      return;
    }

    if (!assented) {
      setErrorMsg('Em hãy đồng ý với nguyên tắc khám phá để tiếp tục nhé.');
      return;
    }

    let profile = getStudentProfile(cleanCode);
    if (!profile) {
      // Nếu là mã mới nhập lần đầu, khởi tạo hồ sơ ẩn danh
      profile = createInitialProfile(cleanCode);
      saveStudentProfile(profile);
    }
    setCurrentStudentCode(cleanCode);
    onCodeSelected(cleanCode);
    onClose();
  };

  const handleRegenerateCode = () => {
    setGeneratedCode(generateStudentCode());
    setErrorMsg(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8">
        {canDismiss && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Mã Khám Phá Của Em</h2>
            <p className="text-xs text-slate-500">Bảo mật thông tin • Hoàn toàn ẩn danh</p>
          </div>
        </div>

        {/* Thông báo quyền riêng tư nhẹ nhàng */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 mb-5 text-xs text-slate-600 space-y-1.5">
          <p className="font-semibold text-slate-800 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Không yêu cầu thông tin cá nhân
          </p>
          <p>
            Ứng dụng sử dụng mã ẩn danh <span className="font-semibold text-slate-700">HS-XXXX</span> để lưu hành trình trải nghiệm trên thiết bị. Tuyệt đối không nhập họ tên, số điện thoại, trường lớp, email hay địa chỉ riêng tư.
          </p>
        </div>

        {/* Tab chuyển đổi Tạo mới / Nhập mã cũ */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => { setMode('create'); setErrorMsg(null); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'create'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tạo mã mới
          </button>
          <button
            type="button"
            onClick={() => { setMode('enter'); setErrorMsg(null); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'enter'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tôi đã có mã
          </button>
        </div>

        {/* Nội dung theo Tab */}
        {mode === 'create' ? (
          <div className="space-y-4">
            <div className="text-center p-6 bg-gradient-to-br from-sky-50 to-indigo-50/60 rounded-2xl border border-sky-100">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Mã gợi ý cho em</span>
              <div className="text-3xl font-extrabold text-sky-900 tracking-wider my-2 font-mono">
                {generatedCode}
              </div>
              <button
                type="button"
                onClick={handleRegenerateCode}
                className="inline-flex items-center gap-1 text-xs text-sky-600 hover:text-sky-800 font-medium mt-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Đổi mã ngẫu nhiên khác
              </button>
            </div>
            <p className="text-xs text-slate-500 text-center">
              Em có thể ghi lại mã này nếu muốn tiếp tục hành trình trên thiết bị này lần sau.
            </p>
          </div>
        ) : (
          <form onSubmit={handleEnterExisting} className="space-y-4">
            <div>
              <label htmlFor="student-code-input" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                Nhập mã khám phá của em
              </label>
              <input
                id="student-code-input"
                type="text"
                value={enteredCode}
                onChange={(e) => {
                  setEnteredCode(e.target.value.toUpperCase());
                  setErrorMsg(null);
                }}
                placeholder="Ví dụ: HS-K7M4"
                maxLength={7}
                className="w-full px-4 py-3 text-center text-xl font-bold tracking-widest font-mono rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:border-sky-500 uppercase placeholder:text-slate-300 placeholder:normal-case placeholder:text-sm"
              />
            </div>
          </form>
        )}

        {/* Consent / Assent nhẹ nhàng */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={assented}
              onChange={(e) => {
                setAssented(e.target.checked);
                if (e.target.checked) setErrorMsg(null);
              }}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 shrink-0"
            />
            <span className="text-xs text-slate-600 leading-snug">
              Em đã hiểu: <strong>{MANDATORY_DISCLAIMER_TEXT}</strong>
            </span>
          </label>
        </div>

        {errorMsg && (
          <div className="mt-3 p-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-6">
          {mode === 'create' ? (
            <button
              type="button"
              onClick={handleCreateNew}
              className="w-full py-3.5 px-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Sử dụng mã này và bắt đầu
            </button>
          ) : (
            <button
              type="button"
              onClick={handleEnterExisting}
              className="w-full py-3.5 px-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              Xác nhận mã và tiếp tục
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
