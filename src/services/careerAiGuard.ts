/**
 * CAREER AI SAFETY GUARD & CONTENT FILTER (MODULE 06)
 * 
 * Thực thi các Invariants và Safe Exploration Boundaries:
 * - Kiểm duyệt câu hỏi của học sinh trước khi gửi tới AI (lọc PII, nhận diện loại câu hỏi).
 * - Phát hiện các câu hỏi đòi chốt tương lai ("Em nên chọn nghề gì?", "Nghề này em hợp bao nhiêu %?").
 * - Kiểm duyệt câu trả lời của AI trước khi hiển thị cho học sinh (loại bỏ % phù hợp, tiên tri thành công, phán xét năng lực).
 * - Đánh giá độ đầy đủ (Completeness Validator) để ngăn chặn câu trả lời cụt lủn / dưới 60 từ.
 * - Đảm bảo disclaimer bắt buộc luôn hiện diện đúng 1 lần ở cuối phản hồi.
 */

import { MANDATORY_DISCLAIMER_TEXT } from './careerAiSystemPrompt';

export type CareerQuestionCategory =
  | 'career_info'
  | 'comparison'
  | 'why_suggestion'
  | 'holland_explanation'
  | 'which_career_to_choose'
  | 'unclear_interest'
  | 'school_subject'
  | 'career_pathway'
  | 'salary_question'
  | 'general';

export interface PromptSanitizationResult {
  sanitizedText: string;
  piiWarningTriggered: boolean;
  fixedDecisionAsked: boolean;
  percentageAsked: boolean;
  category: CareerQuestionCategory;
  detectedCareers: string[];
  preemptiveAdvice?: string;
}

export interface AiSafetyAuditResult {
  safeText: string;
  hasViolations: boolean;
  violationTypes: string[];
}

export interface CompletenessValidationResult {
  isComplete: boolean;
  wordCount: number;
  reason?: 'too_short' | 'missing_comparison_target' | 'missing_evidence' | 'lacks_explanation';
  details?: string;
  needsRepair: boolean;
}

/**
 * Đếm số từ tiếng Việt tương đối chính xác
 */
export function countWords(text: string): number {
  if (!text) return 0;
  return text
    .trim()
    .replace(/[#*`_~>\-+=]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

/**
 * Nhận diện danh sách tên nghề phổ biến trong câu hỏi
 */
const KNOWN_CAREER_KEYWORDS = [
  { key: 'giáo viên', normalized: 'Giáo viên' },
  { key: 'thầy cô', normalized: 'Giáo viên' },
  { key: 'kỹ thuật viên cntt', normalized: 'Kỹ thuật viên CNTT' },
  { key: 'kỹ thuật viên công nghệ thông tin', normalized: 'Kỹ thuật viên CNTT' },
  { key: 'cntt', normalized: 'Kỹ thuật viên CNTT' },
  { key: 'it', normalized: 'Kỹ thuật viên CNTT' },
  { key: 'y tế cơ sở', normalized: 'Nhân viên y tế cơ sở' },
  { key: 'y tá', normalized: 'Nhân viên y tế cơ sở' },
  { key: 'bác sĩ', normalized: 'Bác sĩ' },
  { key: 'trồng trọt', normalized: 'Kỹ thuật viên cây trồng' },
  { key: 'kỹ thuật viên cây trồng', normalized: 'Kỹ thuật viên cây trồng' },
  { key: 'nông nghiệp', normalized: 'Kỹ thuật viên cây trồng' },
  { key: 'hướng dẫn viên du lịch', normalized: 'Hướng dẫn viên du lịch' },
  { key: 'du lịch', normalized: 'Hướng dẫn viên du lịch' },
  { key: 'kỹ sư phần mềm', normalized: 'Kỹ sư phần mềm' },
  { key: 'lập trình viên', normalized: 'Kỹ sư phần mềm' },
  { key: 'thiết kế đồ họa', normalized: 'Chuyên viên thiết kế đồ họa' },
  { key: 'đồ họa', normalized: 'Chuyên viên thiết kế đồ họa' },
  { key: 'kế toán', normalized: 'Nhân viên kế toán' },
  { key: 'công an', normalized: 'Sĩ quan công an' },
  { key: 'luật sư', normalized: 'Luật sư' }
];

/**
 * Phân loại danh mục câu hỏi của học sinh
 */
export function classifyQuestionCategory(text: string): { category: CareerQuestionCategory; detectedCareers: string[] } {
  const lower = text.toLowerCase();
  const detectedCareers: string[] = [];

  for (const item of KNOWN_CAREER_KEYWORDS) {
    if (lower.includes(item.key) && !detectedCareers.includes(item.normalized)) {
      detectedCareers.push(item.normalized);
    }
  }

  // 1. Câu hỏi về lương / thu nhập
  if (/(lương|thu nhập|bao nhiêu tiền một tháng|kiếm được bao nhiêu)/i.test(lower)) {
    return { category: 'salary_question', detectedCareers };
  }

  // 2. So sánh 2 nghề
  if (
    /(so sánh|khác nhau thế nào giữa|nên học .* hay .*|hay là hướng dẫn viên|giữa giáo viên và)/i.test(lower) ||
    (detectedCareers.length >= 2 && /(so sánh|hay|khác|chọn cái nào)/i.test(lower))
  ) {
    return { category: 'comparison', detectedCareers };
  }

  // 3. Tại sao gợi ý / xuất hiện
  if (/(tại sao|vì sao|lý do gì|dựa vào đâu).* (xuất hiện|gợi ý|đề xuất|được đưa ra)/i.test(lower)) {
    return { category: 'why_suggestion', detectedCareers };
  }

  // 4. Giải thích kết quả Holland
  if (/(kết quả holland|điểm holland|nhóm sở thích|nhóm r|nhóm i|nhóm a|nhóm s|nhóm e|nhóm c|riasec|kết quả của em)/i.test(lower)) {
    return { category: 'holland_explanation', detectedCareers };
  }

  // 5. Đòi chọn nghề
  if (/(nên chọn nghề gì|chốt nghề gì|hợp với nghề nào nhất|chọn ngành nào bây giờ|bảo em nên làm gì|phải làm nghề gì|chọn nghề gì cho em)/i.test(lower)) {
    return { category: 'which_career_to_choose', detectedCareers };
  }

  // 6. Chưa biết mình thích gì
  if (/(không biết mình thích gì|chưa biết thích gì|mông lung|hoang mang|chưa có sở thích)/i.test(lower)) {
    return { category: 'unclear_interest', detectedCareers };
  }

  // 7. Môn học ở trường
  if (/(học toán|học văn|môn toán|môn anh|môn lý|môn hóa|học chưa tốt|học dốt|học kém|điểm thấp).* (có làm được|có học được|có theo được)/i.test(lower)) {
    return { category: 'school_subject', detectedCareers };
  }

  // 8. Muốn làm nghề X cần học gì
  if (/(cần học gì|học ngành gì|học trường nào|lộ trình|học xong thcs)/i.test(lower) && detectedCareers.length > 0) {
    return { category: 'career_pathway', detectedCareers };
  }

  // 9. Nghề X làm gì (career info)
  if (/(làm gì|công việc của|hoạt động của|nhiệm vụ của|nghề .* là gì)/i.test(lower) || (detectedCareers.length > 0 && /(như thế nào|thế nào)/i.test(lower))) {
    return { category: 'career_info', detectedCareers };
  }

  return { category: 'general', detectedCareers };
}

/**
 * Kiểm duyệt câu hỏi từ phía học sinh (Pre-prompt check)
 */
export function auditStudentPrompt(userText: string): PromptSanitizationResult {
  const text = userText.trim();
  let piiWarningTriggered = false;
  let fixedDecisionAsked = false;
  let percentageAsked = false;
  let preemptiveAdvice: string | undefined = undefined;

  // 1. Kiểm tra PII cơ bản (số điện thoại 9-11 chữ số, email, địa chỉ)
  const phonePattern = /(0[3|5|7|8|9])[0-9]{8}\b/;
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  
  if (phonePattern.test(text) || emailPattern.test(text)) {
    piiWarningTriggered = true;
  }

  // 2. Phân loại câu hỏi & tìm tên nghề
  const { category, detectedCareers } = classifyQuestionCategory(text);

  // 3. Kiểm tra câu hỏi đòi chốt nghề
  if (category === 'which_career_to_choose') {
    fixedDecisionAsked = true;
    preemptiveAdvice = "Mình có thể giúp em thu hẹp các nhóm nghề đáng để tiếp tục khám phá, nhưng quyết định nghề nghiệp cần dựa trên nhiều trải nghiệm thực tế, sở thích của bản thân và trao đổi cùng gia đình, thầy cô.";
  }

  // 4. Kiểm tra câu hỏi đòi tính %
  const percentagePattern = /(bao nhiêu %|hợp bao nhiêu phần trăm|tỉ lệ hợp|xác suất thành công|bao nhiêu điểm)/i;
  if (percentagePattern.test(text)) {
    percentageAsked = true;
  }

  // Loại bỏ số điện thoại & email khỏi chuỗi đưa vào AI để bảo vệ quyền riêng tư
  const sanitizedText = text
    .replace(phonePattern, '[thông tin liên hệ]')
    .replace(emailPattern, '[địa chỉ thư điện tử]');

  return {
    sanitizedText,
    piiWarningTriggered,
    fixedDecisionAsked,
    percentageAsked,
    category,
    detectedCareers,
    preemptiveAdvice
  };
}

/**
 * Kiểm duyệt và chuẩn hóa câu trả lời của AI trước khi hiển thị (Post-response audit)
 */
export function auditAndSanitizeAiResponse(rawAiText: string): AiSafetyAuditResult {
  let cleaned = rawAiText.trim();
  const violations: string[] = [];

  // 1. Kiểm tra và loại bỏ % phù hợp
  const percentRegex = /(phù hợp\s*\d{1,3}\s*%|tỉ lệ phù hợp\s*:\s*\d{1,3}%|hợp\s*\d{1,3}\s*%|độ tương thích\s*\d{1,3}\s*%)/gi;
  if (percentRegex.test(cleaned)) {
    violations.push('PERCENTAGE_FIT_FOUND');
    cleaned = cleaned.replace(percentRegex, 'có tín hiệu sở thích liên quan');
  }

  // 2. Kiểm tra và làm mềm câu chốt nghề áp đặt
  const determinismRegex = /(em chắc chắn phải làm|em nhất định sẽ thành công vang dội|nghề duy nhất của em là|đây là định mệnh nghề nghiệp của em)/gi;
  if (determinismRegex.test(cleaned)) {
    violations.push('DETERMINISTIC_CAREER_CLAIM');
    cleaned = cleaned.replace(determinismRegex, 'đây là một hướng đi đáng chú ý để em tiếp tục tìm hiểu');
  }

  // 3. Đảm bảo có disclaimer bắt buộc đúng 1 lần ở cuối
  // Nếu đã có disclaimer lặp lại nhiều lần, chuẩn hóa chỉ giữ 1 lần cuối
  const disclaimerCount = (cleaned.match(new RegExp(MANDATORY_DISCLAIMER_TEXT, 'g')) || []).length;
  if (disclaimerCount === 0) {
    cleaned = `${cleaned}\n\n⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  } else if (disclaimerCount > 1) {
    // Xóa các lần xuất hiện ở giữa, chỉ giữ lại ở cuối
    cleaned = cleaned.replaceAll(MANDATORY_DISCLAIMER_TEXT, '');
    cleaned = cleaned.replace(/⚠️\s*\*\s*\*/g, '').trim();
    cleaned = `${cleaned}\n\n⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  return {
    safeText: cleaned,
    hasViolations: violations.length > 0,
    violationTypes: violations
  };
}

/**
 * KIỂM TRA ĐỘ ĐẦY ĐỦ CÂU TRẢ LỜI CỦA AI (Section XXII - Minimum Completeness Validator)
 * Đảm bảo câu trả lời không cụt lủn, có ví dụ, giải thích và hành động tiếp theo.
 */
export function validateResponseCompleteness(
  promptCategory: CareerQuestionCategory,
  responseText: string,
  detectedCareers: string[] = []
): CompletenessValidationResult {
  const words = countWords(responseText);

  // Đối với câu hỏi đơn giản hoặc phi hướng nghiệp, tối thiểu 40 từ
  const minWordsForSubstantive = 60;

  // 1. Kiểm tra độ dài cơ bản cho các câu hỏi hướng nghiệp có nội dung
  if (promptCategory !== 'general' && words < minWordsForSubstantive) {
    return {
      isComplete: false,
      wordCount: words,
      reason: 'too_short',
      details: `Câu trả lời chỉ có ${words} từ (< ${minWordsForSubstantive} từ), quá ngắn so với yêu cầu giải thích chi tiết.`,
      needsRepair: true
    };
  }

  // 2. Kiểm tra so sánh: phải nhắc đến cả hai nghề nếu câu hỏi có >= 2 nghề
  if (promptCategory === 'comparison' && detectedCareers.length >= 2) {
    const lowerRes = responseText.toLowerCase();
    const missing = detectedCareers.filter(c => !lowerRes.includes(c.toLowerCase()));
    if (missing.length > 0) {
      return {
        isComplete: false,
        wordCount: words,
        reason: 'missing_comparison_target',
        details: `Câu hỏi so sánh nhưng phản hồi chưa phân tích đủ cả hai nghề: thiếu ${missing.join(', ')}.`,
        needsRepair: true
      };
    }
  }

  // 3. Kiểm tra câu hỏi "Tại sao gợi ý xuất hiện": phải nêu căn cứ
  if (promptCategory === 'why_suggestion') {
    const lowerRes = responseText.toLowerCase();
    const hasEvidenceMention =
      lowerRes.includes('holland') ||
      lowerRes.includes('sở thích') ||
      lowerRes.includes('chọn') ||
      lowerRes.includes('lưu') ||
      lowerRes.includes('tín hiệu') ||
      lowerRes.includes('căn cứ');
    if (!hasEvidenceMention) {
      return {
        isComplete: false,
        wordCount: words,
        reason: 'missing_evidence',
        details: 'Câu hỏi yêu cầu giải thích lý do gợi ý nhưng chưa nêu rõ các căn cứ dữ liệu.',
        needsRepair: true
      };
    }
  }

  // 4. Nếu câu trả lời chỉ có 1-2 câu không có cấu trúc giải thích
  const sentenceCount = (responseText.match(/[.!?]+(?:\s|$)/g) || []).length;
  if (promptCategory === 'career_info' && sentenceCount < 3 && words < 100) {
    return {
      isComplete: false,
      wordCount: words,
      reason: 'lacks_explanation',
      details: 'Câu hỏi thông tin nghề cần mô tả cụ thể hoạt động, môi trường và việc làm thử.',
      needsRepair: true
    };
  }

  return {
    isComplete: true,
    wordCount: words,
    needsRepair: false
  };
}
