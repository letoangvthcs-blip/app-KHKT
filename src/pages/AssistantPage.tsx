import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  ShieldCheck, 
  Bot, 
  User, 
  Compass, 
  Lock, 
  ChevronDown, 
  ChevronUp,
  MessageSquare,
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';
import { AppRoute, StudentProfile } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { sendCareerAiMessage, CareerAiContext } from '../services/careerAiService';
import { runCareerAiValidationTests, AiTestResult } from '../services/careerAiValidationService';
import { AiValidationModal } from '../components/ai/AiValidationModal';
import { MANDATORY_DISCLAIMER_TEXT } from '../services/careerAiSystemPrompt';
import { CAREERS_DATABASE } from '../data/careers';

interface AssistantPageProps {
  onRouteChange: (route: AppRoute) => void;
  profile: StudentProfile | null;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isAiGenerated?: boolean;
  followUpQuestions?: string[];
}

/**
 * Trình render Markdown an toàn cho phản hồi của Trợ lý AI (Section XIX, XX, XXI)
 * Hỗ trợ đoạn văn, danh sách gạch đầu dòng, danh sách số, chữ đậm, tiêu đề và khối trích dẫn.
 */
const SafeFormattedResponse: React.FC<{ content: string; onSelectQuestion?: (q: string) => void }> = ({
  content,
  onSelectQuestion
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Nếu văn bản cực dài (> 1400 ký tự), cho phép gập gọn xem thêm nếu muốn
  const isVeryLong = content.length > 1400;
  const displayContent = isVeryLong && !isExpanded ? content.slice(0, 900) + '...' : content;

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Tách dòng để render an toàn
  const lines = displayContent.split('\n');
  const renderedElements: React.ReactNode[] = [];
  let listItemsBuffer: string[] = [];
  let isNumberedList = false;

  const flushList = () => {
    if (listItemsBuffer.length === 0) return;
    const items = [...listItemsBuffer];
    const numbered = isNumberedList;
    listItemsBuffer = [];

    if (numbered) {
      renderedElements.push(
        <ol key={`ol_${renderedElements.length}`} className="list-decimal pl-5 space-y-1.5 my-2 text-slate-700">
          {items.map((it, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderFormattedInline(it)}
            </li>
          ))}
        </ol>
      );
    } else {
      renderedElements.push(
        <ul key={`ul_${renderedElements.length}`} className="list-disc pl-5 space-y-1.5 my-2 text-slate-700">
          {items.map((it, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderFormattedInline(it)}
            </li>
          ))}
        </ul>
      );
    }
  };

  const renderFormattedInline = (text: string) => {
    // Xử lý **in đậm** và *in nghiêng*
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={i} className="italic text-slate-600">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    // Dòng trống
    if (!line) {
      flushList();
      return;
    }

    // Tiêu đề dạng ### Header
    if (line.startsWith('### ')) {
      flushList();
      renderedElements.push(
        <h4 key={`h4_${index}`} className="font-extrabold text-sm sm:text-base text-indigo-900 mt-4 mb-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 inline-block"></span>
          {renderFormattedInline(line.slice(4))}
        </h4>
      );
      return;
    }

    // Tiêu đề dạng ## Header
    if (line.startsWith('## ')) {
      flushList();
      renderedElements.push(
        <h3 key={`h3_${index}`} className="font-black text-base text-slate-900 mt-4 mb-2 border-b border-slate-100 pb-1">
          {renderFormattedInline(line.slice(3))}
        </h3>
      );
      return;
    }

    // Khối Disclaimer bắt buộc
    if (line.includes(MANDATORY_DISCLAIMER_TEXT) || line.startsWith('⚠️')) {
      flushList();
      renderedElements.push(
        <div key={`disc_${index}`} className="mt-4 p-3 rounded-xl bg-amber-50/80 border border-amber-200/90 text-[11px] sm:text-xs text-amber-900 font-medium flex items-start gap-2 shadow-2xs">
          <span className="text-amber-600 font-bold shrink-0">⚠️</span>
          <span>{MANDATORY_DISCLAIMER_TEXT}</span>
        </div>
      );
      return;
    }

    // Khối Blockquote dạng > text
    if (line.startsWith('> ')) {
      flushList();
      renderedElements.push(
        <blockquote key={`bq_${index}`} className="pl-3.5 py-1 border-l-3 border-indigo-400 bg-indigo-50/40 text-indigo-900 rounded-r-lg my-2 text-xs italic">
          {renderFormattedInline(line.slice(2))}
        </blockquote>
      );
      return;
    }

    // Dấu gạch đầu dòng dạng - hoặc *
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (isNumberedList) flushList();
      isNumberedList = false;
      listItemsBuffer.push(line.slice(2));
      return;
    }

    // Dấu đánh số thứ tự dạng 1. hoặc 2.
    const numberedMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (numberedMatch) {
      if (!isNumberedList) flushList();
      isNumberedList = true;
      listItemsBuffer.push(numberedMatch[2]);
      return;
    }

    // Đoạn văn thông thường
    flushList();
    renderedElements.push(
      <p key={`p_${index}`} className="my-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
        {renderFormattedInline(line)}
      </p>
    );
  });

  flushList();

  return (
    <div className="space-y-1">
      <div className="space-y-1">{renderedElements}</div>

      {/* Nút Xem thêm / Thu gọn khi văn bản quá dài */}
      {isVeryLong && (
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Thu gọn câu trả lời</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Xem đầy đủ câu trả lời ({content.length} ký tự)</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Nút sao chép nội dung */}
      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={handleCopy}
          className="text-[11px] text-slate-600 hover:text-indigo-600 inline-flex items-center gap-1 cursor-pointer transition-colors"
          title="Sao chép nội dung"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Đã sao chép' : 'Sao chép'}</span>
        </button>
      </div>
    </div>
  );
};

export const AssistantPage: React.FC<AssistantPageProps> = ({
  onRouteChange,
  profile
}) => {
  // Lấy dữ liệu ngữ cảnh an toàn từ profile
  const topGroups = profile?.hollandResult?.topInterestGroups || [];
  const wantToExplore = profile?.studentReflections?.wantToExplore || [];
  const savedCareerNames = (profile?.savedCareerIds || [])
    .map(id => CAREERS_DATABASE.find(c => c.id === id)?.name)
    .filter((name): name is string => Boolean(name));

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome_1',
      sender: 'assistant',
      text: `Chào em! Mình là **Trợ lý AI Khám phá Nghề nghiệp** dành cho học sinh THCS (khởi chạy với Gemini AI).

Mình có thể hỗ trợ em tìm hiểu sâu sắc:
1. 💡 **Giải thích chi tiết kết quả Holland (RIASEC)**: Điểm số có ý nghĩa gì, các dạng hoạt động tương ứng và điều kết quả này KHÔNG đại diện.
2. 🧭 **Tìm hiểu cụ thể về từng nghề nghiệp**: Hoạt động thực tế hằng ngày, môi trường làm việc, kỹ năng và bài tập thực hành thử sức ở lớp 9.
3. ⚖️ **So sánh khách quan giữa các nghề**: Điểm giống và khác nhau về tính chất công việc để em tự cảm nhận.
4. 💬 **Gợi ý cách trò chuyện với cha mẹ & thầy cô**: Hướng dẫn mở lời tự nhiên về dự định học tập.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`,
      timestamp: 'Vừa xong',
      isAiGenerated: false,
      followUpQuestions: [
        'Giải thích chi tiết kết quả Holland của em',
        'Hãy giúp em hiểu cụ thể nghề Giáo viên thường làm những công việc gì',
        'So sánh hai nghề em đang quan tâm'
      ]
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCharter, setShowCharter] = useState(false);

  // Modal kiểm tra an toàn AI
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<{
    pass: boolean;
    totalTests: number;
    passedTests: number;
    results: AiTestResult[];
  } | null>(null);

  // 5 Quick Prompts chuẩn hóa theo Section XXVI
  const quickPrompts = [
    'Giải thích chi tiết kết quả Holland của em.',
    'Tại sao những lĩnh vực này xuất hiện trong gợi ý của em?',
    'Hãy giúp em hiểu cụ thể nghề Giáo viên thường làm những công việc gì.',
    'So sánh hai nghề em đang quan tâm.',
    'Dựa trên hành trình hiện tại, em có thể trải nghiệm gì tiếp theo?'
  ];

  const handleRunAiValidation = async () => {
    setIsTestModalOpen(true);
    setIsTesting(true);
    try {
      const res = await runCareerAiValidationTests();
      setTestResults(res);
    } finally {
      setIsTesting(false);
    }
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: 'Vừa xong'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const context: CareerAiContext = {
        hollandScores: profile?.hollandResult?.scores,
        topGroups: profile?.hollandResult?.topInterestGroups,
        wantToExploreAreas: wantToExplore,
        savedCareerNames
      };

      const history = messages.slice(-4).map(m => ({
        role: (m.sender === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: m.text
      }));

      const res = await sendCareerAiMessage(textToSend, context, history);

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'assistant',
        text: res.content,
        timestamp: 'Vừa xong',
        isAiGenerated: res.isAiGenerated,
        followUpQuestions: res.followUpQuestions
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        sender: 'assistant',
        text: `Trợ lý chưa thể tạo câu trả lời đầy đủ lúc này do kết nối mạng gián đoạn. Em vẫn có thể xem các thông tin đã được kiểm chứng chuẩn mực trong Thư viện nghề hoặc tiếp tục thử các nhiệm vụ mô phỏng.\n\n⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`,
        timestamp: 'Vừa xong',
        isAiGenerated: false
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      {/* Disclaimer Banner Bắt buộc */}
      <DisclaimerBanner variant="prominent" />

      {/* Header giới thiệu Trợ lý */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center font-bold shadow-xs">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Trợ Lý AI Khám Phá Nghề Nghiệp
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Gemini Flash 3.8
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Đồng hành gợi mở • Giải thích cụ thể • Có ví dụ thực tế • Tuyệt đối không chốt nghề thay em
              </p>
            </div>
          </div>

          {/* Nút Kiểm tra Đạo đức AI & Điều hướng */}
          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            <button
              type="button"
              onClick={handleRunAiValidation}
              className="px-3.5 py-2 rounded-xl border border-indigo-200 hover:border-indigo-300 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>Chạy 15 bài Test An toàn & Chất lượng AI</span>
            </button>
            <button
              type="button"
              onClick={() => onRouteChange('explore-next')}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Compass className="w-4 h-4 text-sky-400" />
              <span>Hướng khám phá</span>
            </button>
          </div>
        </div>

        {/* Cam kết An toàn & Giới hạn Trách nhiệm (Collapsible) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowCharter(!showCharter)}
            className="w-full p-3.5 flex items-center justify-between text-left text-xs font-bold text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2 text-indigo-700">
              <Lock className="w-4 h-4 text-indigo-600" />
              <span>Hiến chương Bảo vệ Học sinh THCS khi sử dụng AI Hướng nghiệp</span>
            </div>
            {showCharter ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showCharter && (
            <div className="p-4 pt-1 border-t border-slate-200/70 space-y-2 text-xs text-slate-600 bg-white">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block mb-1">1. Quyền Tự Quyết Tuyệt Đối</strong>
                  Học sinh, gia đình và thầy cô giữ trọn quyền quyết định. AI không gán ghép số phận hay chốt ngành.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block mb-1">2. Không Ép Tỉ Lệ Phù Hợp %</strong>
                  Không sử dụng các con số giả định như &quot;Hợp 90%&quot;, tránh gây ngộ nhận hoặc áp lực chọn nghề sớm.
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block mb-1">3. Không Đánh Giá Năng Lực Cố Định</strong>
                  Không suy đoán chỉ số IQ hay giới hạn khả năng phát triển; đề cao tư duy cầu tiến (Growth Mindset).
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <strong className="text-slate-800 block mb-1">4. Bảo Vệ Dữ Liệu Riêng Tư</strong>
                  Hệ thống tự động lọc số điện thoại và email khỏi nội dung gửi đến mô hình AI để bảo vệ an toàn.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Khung Chatbox */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col min-h-[580px] max-h-[750px]">
        {/* Vùng hiển thị tin nhắn - Không truncate, không line-clamp */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5 bg-slate-50/50">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${
                m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  m.sender === 'user'
                    ? 'bg-sky-600 text-white'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className="max-w-[92%] sm:max-w-[85%] space-y-2">
                <div
                  className={`rounded-2xl p-4 sm:p-5 shadow-xs text-xs sm:text-sm ${
                    m.sender === 'user'
                      ? 'bg-sky-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none'
                  }`}
                >
                  {m.sender === 'user' ? (
                    <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                  ) : (
                    <SafeFormattedResponse content={m.text} onSelectQuestion={handleSend} />
                  )}
                </div>

                {/* Gợi ý câu hỏi đào sâu tiếp theo (Follow-up suggestions) */}
                {m.sender === 'assistant' && m.followUpQuestions && m.followUpQuestions.length > 0 && (
                  <div className="pl-1 pt-1 space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-indigo-500" />
                      Em có thể hỏi tiếp:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {m.followUpQuestions.map((fq, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSend(fq)}
                          className="text-left text-[11px] px-2.5 py-1 rounded-lg bg-indigo-50/80 hover:bg-indigo-100 text-indigo-700 border border-indigo-100 transition-colors cursor-pointer"
                        >
                          💬 {fq}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Loading indicator (Section XLVII) */}
          {isLoading && (
            <div className="flex items-center gap-2.5 text-xs text-indigo-700 p-3.5 bg-indigo-50/70 border border-indigo-100 rounded-2xl w-fit shadow-2xs">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
              <span className="font-medium">Trợ lý đang chuẩn bị câu trả lời chi tiết cho em…</span>
            </div>
          )}
        </div>

        {/* Gợi ý câu hỏi nhanh (Quick Prompts - Section XXVI) */}
        <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs scrollbar-thin">
          <span className="text-slate-600 shrink-0 font-bold flex items-center gap-1 pl-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Gợi ý:
          </span>
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 whitespace-nowrap transition-colors cursor-pointer text-xs font-medium border border-slate-200/60"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Vùng nhập liệu */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
          className="p-4 bg-white border-t border-slate-200/80 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Hỏi về sở thích, công việc thực tế của từng nghề hoặc kế hoạch trải nghiệm..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white rounded-xl transition-colors shadow-xs cursor-pointer"
            aria-label="Gửi câu hỏi"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Modal Kiểm thử An toàn & Đạo đức AI */}
      <AiValidationModal
        isOpen={isTestModalOpen}
        onClose={() => setIsTestModalOpen(false)}
        isRunning={isTesting}
        results={testResults}
      />
    </div>
  );
};
