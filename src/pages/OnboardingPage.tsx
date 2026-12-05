import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Check, 
  RefreshCw, 
  KeyRound, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { AppRoute } from '../types';
import { generateStudentCode, isValidStudentCode, createInitialProfile, saveStudentProfile, setCurrentStudentCode, getStudentProfile } from '../services/storageService';
import { MANDATORY_DISCLAIMER_TEXT } from '../services/careerAiSystemPrompt';

interface OnboardingPageProps {
  onRouteChange: (route: AppRoute) => void;
  onCodeAssigned: (code: string) => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({
  onRouteChange,
  onCodeAssigned
}) => {
  const [activeCard, setActiveCard] = useState<number>(0);
  const [assented, setAssented] = useState<boolean>(true);
  const [mode, setMode] = useState<'create' | 'enter'>('create');
  const [generatedCode, setGeneratedCode] = useState<string>(() => generateStudentCode());
  const [enteredCode, setEnteredCode] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const cards = [
    {
      index: 0,
      title: 'Không phải bài kiểm tra chọn nghề',
      subtitle: 'Ở đây không có đáp án nghề nghiệp duy nhất dành cho em.',
      description: 'Mỗi người có những sở thích và điều muốn khám phá khác nhau. Ứng dụng không chấm điểm em “hợp hay không hợp”, mà giúp em nhìn nhận rõ những hoạt động mình yêu thích.',
      bgColor: 'from-sky-500/10 to-blue-500/10',
      borderColor: 'border-sky-200'
    },
    {
      index: 1,
      title: 'Trải nghiệm để hiểu thêm',
      subtitle: 'Em có thể thử nhiều nhóm nghề và thay đổi suy nghĩ sau mỗi trải nghiệm.',
      description: 'Qua các nhiệm vụ mô phỏng thực tế, em sẽ biết một ngày làm việc của nghề diễn ra như thế nào. Việc thay đổi suy nghĩ sau khi thử nghiệm là hoàn toàn bình thường và đáng mừng!',
      bgColor: 'from-teal-500/10 to-emerald-500/10',
      borderColor: 'border-teal-200'
    },
    {
      index: 2,
      title: 'Quyết định vẫn là của em',
      subtitle: 'Ứng dụng chỉ cung cấp thông tin và câu hỏi gợi mở.',
      description: 'Không có AI hay hệ thống nào quyết định tương lai thay em. Em luôn giữ quyền tự chủ cao nhất, cùng với sự chia sẻ từ gia đình và thầy cô.',
      bgColor: 'from-purple-500/10 to-indigo-500/10',
      borderColor: 'border-purple-200'
    }
  ];

  const handleStartDiscovery = () => {
    if (!assented) {
      setErrorMsg('Em hãy tích chọn đồng ý với nguyên tắc khám phá ở dưới nhé.');
      return;
    }

    let codeToUse = '';
    if (mode === 'create') {
      codeToUse = generatedCode;
    } else {
      const clean = enteredCode.trim().toUpperCase();
      if (!isValidStudentCode(clean)) {
        setErrorMsg('Mã không hợp lệ. Vui lòng nhập đúng định dạng HS-XXXX (ví dụ: HS-K7M4).');
        return;
      }
      codeToUse = clean;
    }

    let profile = getStudentProfile(codeToUse);
    if (!profile) {
      profile = createInitialProfile(codeToUse);
      saveStudentProfile(profile);
    }

    setCurrentStudentCode(codeToUse);
    onCodeAssigned(codeToUse);
    onRouteChange('self-discovery');
  };

  return (
    <div className="max-w-3xl mx-auto py-6 sm:py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs uppercase font-extrabold tracking-widest text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
          Bước chuẩn bị khởi động
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Chào mừng em đến với hành trình
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Hãy cùng tìm hiểu 3 nguyên tắc quan trọng trước khi bắt đầu nhé!
        </p>
      </div>

      {/* 3 Slide Cards Ngắn */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div
            key={c.index}
            onClick={() => setActiveCard(c.index)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeCard === c.index
                ? `bg-white shadow-md ${c.borderColor} ring-2 ring-sky-500/20`
                : 'bg-white/60 hover:bg-white border-slate-200'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                  0{c.index + 1}
                </span>
                {activeCard === c.index && (
                  <CheckCircle2 className="w-4 h-4 text-sky-600" />
                )}
              </div>
              <h3 className="font-bold text-slate-900 text-base leading-snug">
                {c.title}
              </h3>
              <p className="text-xs font-semibold text-sky-700 italic">
                “{c.subtitle}”
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {c.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* KHỐI TẠO MÃ HOẶC NHẬP MÃ HS-XXXX */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Mã Khám Phá Của Em
            </h3>
            <p className="text-xs text-slate-500">
              Hoàn toàn ẩn danh • Không cần đăng ký email hay mật khẩu
            </p>
          </div>
        </div>

        {/* Cảnh báo bảo mật */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          Ứng dụng sử dụng mã ẩn danh để lưu hành trình khám phá. Không nhập họ tên, số điện thoại, địa chỉ, email hoặc thông tin riêng tư.
        </div>

        {/* Tab chọn Tạo mới hoặc Đã có mã */}
        <div className="flex p-1 bg-slate-100 rounded-xl max-w-sm mx-auto">
          <button
            type="button"
            onClick={() => { setMode('create'); setErrorMsg(null); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              mode === 'create'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tạo mã mới cho em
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
            Em đã có mã cũ
          </button>
        </div>

        {mode === 'create' ? (
          <div className="text-center p-6 bg-gradient-to-br from-sky-50 to-indigo-50/50 rounded-2xl border border-sky-100 space-y-2">
            <span className="text-xs font-semibold text-slate-500">Mã của em là:</span>
            <div className="text-3xl font-extrabold text-sky-900 font-mono tracking-widest">
              {generatedCode}
            </div>
            <button
              type="button"
              onClick={() => setGeneratedCode(generateStudentCode())}
              className="inline-flex items-center gap-1.5 text-xs text-sky-600 hover:text-sky-800 font-medium"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Đổi mã khác
            </button>
          </div>
        ) : (
          <div className="max-w-sm mx-auto space-y-2">
            <label htmlFor="code-input" className="block text-xs font-bold text-slate-700 text-center uppercase">
              Nhập mã HS-XXXX của em
            </label>
            <input
              id="code-input"
              type="text"
              value={enteredCode}
              onChange={(e) => {
                setEnteredCode(e.target.value.toUpperCase());
                setErrorMsg(null);
              }}
              placeholder="HS-XXXX"
              maxLength={7}
              className="w-full px-4 py-3 text-center text-xl font-bold font-mono tracking-widest rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:border-sky-500 uppercase"
            />
          </div>
        )}

        {/* Consent / Assent Checkbox */}
        <div className="pt-2">
          <label className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 cursor-pointer">
            <input
              type="checkbox"
              checked={assented}
              onChange={(e) => {
                setAssented(e.target.checked);
                if (e.target.checked) setErrorMsg(null);
              }}
              className="mt-0.5 w-4 h-4 rounded border-amber-400 text-sky-600 focus:ring-sky-500 shrink-0"
            />
            <span className="text-xs text-amber-950 font-medium leading-relaxed">
              ☑ Em đã hiểu đây là công cụ khám phá và tham khảo, không phải quyết định nghề nghiệp duy nhất.
            </span>
          </label>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Nút hành động */}
        <button
          type="button"
          onClick={handleStartDiscovery}
          className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white rounded-2xl font-bold text-base transition-colors shadow-lg shadow-sky-600/25 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>BẮT ĐẦU KHÁM PHÁ</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
