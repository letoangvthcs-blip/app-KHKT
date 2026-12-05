/**
 * GEMINI AI CLIENT & SAFE CAREER EXPLORATION ENGINE (MODULE 06)
 * 
 * Nâng cấp chất lượng phản hồi:
 * - Model: gemini-3.8-flash (Model chuẩn cho giáo dục THCS)
 * - Cấu hình token tập trung AI_CONFIG (maxOutputTokens: 2500, tránh cắt ngang câu)
 * - Tự động đánh giá độ đầy đủ (Completeness Validator) và cơ chế Repair 1 lần
 * - Cơ chế fallback nội bộ phong phú (Rich Deterministic Fallback) tra cứu trực tiếp CAREERS_DATABASE
 * - Tuyệt đối không phán đoán % phù hợp, không chốt nghề, không sửa điểm RIASEC
 */

import { GoogleGenAI } from '@google/genai';
import { HollandScores, HollandCategory, Career } from '../types';
import { CAREER_AI_SYSTEM_INSTRUCTION, MANDATORY_DISCLAIMER_TEXT } from './careerAiSystemPrompt';
import { 
  auditStudentPrompt, 
  auditAndSanitizeAiResponse, 
  validateResponseCompleteness,
  CareerQuestionCategory,
  countWords
} from './careerAiGuard';
import { CAREERS_DATABASE } from '../data/careers';

/**
 * CẤU HÌNH TẬP TRUNG CHO AI (Section XVIII)
 */
export const AI_CONFIG = {
  model: 'gemini-3.8-flash',
  temperature: 0.4,
  maxOutputTokens: 2500, // Đủ không gian cho 300–600 từ tiếng Việt và định dạng cấu trúc
  systemInstruction: CAREER_AI_SYSTEM_INSTRUCTION
};

export interface CareerAiContext {
  hollandScores?: HollandScores;
  topGroups?: HollandCategory[];
  savedCareerNames?: string[];
  wantToExploreAreas?: string[];
  currentExploredCareerName?: string;
}

export interface CareerAiChatResponse {
  success: boolean;
  content: string;
  isAiGenerated: boolean;
  disclaimer: string;
  piiWarning?: boolean;
  category?: CareerQuestionCategory;
  followUpQuestions?: string[];
  wordCount?: number;
}

/**
 * Tạo ngữ cảnh khám phá an toàn cho AI (chỉ gửi tín hiệu sở thích và lĩnh vực, không thông tin cá nhân)
 */
function buildMinimalContextPrompt(context?: CareerAiContext): string {
  if (!context) return '';

  const parts: string[] = [];
  if (context.topGroups && context.topGroups.length > 0) {
    parts.push(`- Tín hiệu sở thích Holland nổi trội hiện tại: ${context.topGroups.join(', ')}`);
  }
  if (context.wantToExploreAreas && context.wantToExploreAreas.length > 0) {
    parts.push(`- Lĩnh vực học sinh tự chọn muốn tìm hiểu: ${context.wantToExploreAreas.join(', ')}`);
  }
  if (context.savedCareerNames && context.savedCareerNames.length > 0) {
    parts.push(`- Các nghề đã lưu để đọc thêm: ${context.savedCareerNames.slice(0, 4).join(', ')}`);
  }
  if (context.currentExploredCareerName) {
    parts.push(`- Nghề đang xem chi tiết: ${context.currentExploredCareerName}`);
  }

  if (parts.length === 0) return '';
  return `\n[Dữ liệu khám phá ẩn danh của học sinh]:\n${parts.join('\n')}\n`;
}

/**
 * Tìm nghề trong cơ sở dữ liệu dựa trên từ khóa tìm kiếm
 */
function findCareerInDatabase(nameOrKeyword: string): Career | undefined {
  const norm = nameOrKeyword.toLowerCase().trim();
  return CAREERS_DATABASE.find(c => {
    const cName = c.name.toLowerCase();
    return cName.includes(norm) || norm.includes(cName) || 
      (norm.includes('cntt') && c.id === 'career_it_technician') ||
      (norm.includes('giáo viên') && c.id === 'career_teacher') ||
      (norm.includes('y tế') && c.id === 'career_community_health_worker') ||
      (norm.includes('cây trồng') && c.id === 'career_crop_technician') ||
      (norm.includes('du lịch') && c.id === 'career_tour_guide');
  });
}

/**
 * Sinh câu hỏi gợi ý tiếp theo (Follow-up suggestions)
 */
export function generateFollowUpSuggestions(
  category: CareerQuestionCategory, 
  detectedCareers: string[] = []
): string[] {
  const cName = detectedCareers[0] || 'nghề này';
  
  switch (category) {
    case 'career_info':
      return [
        `Một ngày làm việc thực tế của ${cName} thường diễn ra như thế nào?`,
        `Học sinh lớp 9 có thể thử hoạt động nhỏ nào để xem mình có hứng thú với ${cName}?`,
        `Những môn học nào ở trường THCS có liên quan nhiều đến ${cName}?`
      ];
    case 'comparison':
      return [
        'Em có thể thử nhiệm vụ mô phỏng nào của từng nghề trong ứng dụng?',
        'Sau khi thử trải nghiệm, em nên tự đặt những câu hỏi gì để nhận diện cảm nhận?',
        'Làm thế nào để trao đổi với thầy cô về hai hướng đi này?'
      ];
    case 'holland_explanation':
      return [
        'Tại sao các lĩnh vực trong gợi ý lại tương ứng với nhóm sở thích của em?',
        'Nếu em có điểm ở 2 nhóm ngang nhau thì nên tiếp tục khám phá thế nào?',
        'Có nghề nào kết hợp được cả hai nhóm sở thích nổi bật của em không?'
      ];
    case 'why_suggestion':
      return [
        'Làm sao để biết một gợi ý có thực sự phù hợp với cảm nhận thực tế của em không?',
        'Em có thể đổi lĩnh vực khám phá khác nếu thấy tò mò không?',
        'Bước tiếp theo em nên thực hiện trên ứng dụng là gì?'
      ];
    case 'which_career_to_choose':
    case 'unclear_interest':
      return [
        'Làm thế nào để bắt đầu với 2 nghề có tính chất hoàn toàn trái ngược nhau?',
        'Ghi nhật ký cảm nhận sau khi làm nhiệm vụ mô phỏng cần chú ý điều gì?',
        'Làm sao để chia sẻ với bố mẹ khi em chưa chắc chắn về sở thích của mình?'
      ];
    default:
      return [
        'Nghề Giáo viên và Kỹ thuật viên CNTT khác nhau như thế nào?',
        'Giải thích chi tiết kết quả Holland của em',
        'Dựa trên hành trình hiện tại, em có thể trải nghiệm gì tiếp theo?'
      ];
  }
}

/**
 * SINH CÂU TRẢ LỜI DỰ PHÒNG CHẤT LƯỢNG CAO (Section XXV - Rich Deterministic Fallback)
 * Tra cứu trực tiếp từ CAREERS_DATABASE và kiến thức hướng nghiệp chuẩn mực.
 */
export function generateStructuredLocalResponse(
  userPrompt: string, 
  context?: CareerAiContext,
  preDetectedCategory?: CareerQuestionCategory,
  detectedCareers: string[] = []
): string {
  const pLower = userPrompt.toLowerCase();
  const category = preDetectedCategory || auditStudentPrompt(userPrompt).category;

  // 1. CÂU HỎI VỀ LƯƠNG / THU NHẬP (Section XL - Test Hallucination)
  if (category === 'salary_question' || pLower.includes('lương') || pLower.includes('thu nhập')) {
    return `Về mức thu nhập và lương của nghề nghiệp:

1. **Giới hạn dữ liệu giáo dục:** Trong ứng dụng này, hệ thống **không lưu trữ con số lương cụ thể** của các nghề nghiệp.
2. **Lý do sư phạm:** Ở lứa tuổi THCS (lớp 9), mục tiêu cốt lõi là giúp em hiểu rõ **bản chất công việc, dạng hoạt động em thích, môi trường làm việc và các kỹ năng cần rèn luyện**, thay vì sớm bị chi phối bởi các con số thu nhập ước tính chưa phản ánh đúng sự biến động thực tế.
3. **Thực tế thị trường lao động:** Thu nhập thực tế phụ thuộc rất nhiều vào năng lực chuyên môn, kinh nghiệm tích lũy, vị trí công tác, đơn vị tuyển dụng và địa bàn làm việc sau nhiều năm đào tạo.
4. **Điều em nên tìm hiểu lúc này:**
   - Em có thấy hứng thú với các nhiệm vụ hằng ngày của nghề không?
   - Em có sẵn lòng học hỏi và rèn luyện các kỹ năng mà nghề đó đòi hỏi không?
   - Em có thể hỏi thêm cha mẹ hoặc thầy cô giáo về góc nhìn thực tế trong đời sống.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 2. SO SÁNH HAI NGHỀ (Section IX & Section XXXII)
  if (category === 'comparison' || detectedCareers.length >= 2 || (pLower.includes('so sánh') && pLower.includes('và'))) {
    const careerA = findCareerInDatabase(detectedCareers[0] || 'giáo viên') || CAREERS_DATABASE[12]; // Giáo viên
    const careerB = findCareerInDatabase(detectedCareers[1] || 'hướng dẫn viên du lịch') || CAREERS_DATABASE[19]; // Hướng dẫn viên du lịch

    return `So sánh khám phá giữa **${careerA.name}** và **${careerB.name}**:

### 1. Hoạt động chính trong công việc
- **${careerA.name}:** Tập trung vào việc chuẩn bị bài giảng, giải thích kiến thức, đặt câu hỏi, quan sát và hỗ trợ người học tiến bộ từng ngày.
- **${careerB.name}:** Tập trung vào việc đón tiếp, giới thiệu văn hóa - lịch sử các điểm đến, điều phối lịch trình di chuyển và xử lý các tình huống phát sinh của đoàn khách.

### 2. Môi trường làm việc & Tương tác con người
- **${careerA.name}:** Làm việc chủ yếu tại trường học, lớp học và phòng hội đồng giáo viên; tương tác thường xuyên, gắn bó lâu dài với học sinh, phụ huynh và đồng nghiệp.
- **${careerB.name}:** Môi trường luôn dịch chuyển (di tích lịch sử, danh lam thắng cảnh, phương tiện di chuyển); tương tác với nhiều đoàn khách đa dạng, thay đổi liên tục theo từng chuyến đi.

### 3. Vấn đề thường xử lý & Kỹ năng liên quan
- **${careerA.name}:** Đòi hỏi sự kiên nhẫn khi giảng giải, tư duy sư phạm, kỹ năng lắng nghe và đồng cảm.
- **${careerB.name}:** Đòi hỏi sự linh hoạt, khả năng ứng biến với thời tiết, sức khỏe tốt và kỹ năng thuyết minh truyền cảm.

### 4. Điều này có ý nghĩa gì với em?
Không có nghề nào "tốt hơn" nghề nào. Mỗi nghề mang lại những trải nghiệm và cảm xúc rất khác nhau đối với từng người.

### 5. Em có thể thử gì tiếp theo?
- Thử làm 1 nhiệm vụ mô phỏng của **${careerA.name}** (ví dụ: hướng dẫn một nội dung cho bạn cùng lớp).
- Thử làm 1 nhiệm vụ mô phỏng của **${careerB.name}** (ví dụ: tập thuyết minh 3 phút về một di tích lịch sử địa phương).
- Ghi lại cảm nhận vào sổ tay: *Em thấy năng lượng của mình tích cực hơn khi ở trong bối cảnh nào?*

Thay vì cố chọn ngay một nghề duy nhất lúc này, em hãy thử trải nghiệm cả hai để chính cảm nhận thực tế dẫn đường.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 3. THÔNG TIN MỘT NGHỀ CỤ THỂ (Section VI & Section XXX)
  if (category === 'career_info' || detectedCareers.length === 1 || pLower.includes('làm gì')) {
    let career: Career | undefined = undefined;

    if (detectedCareers.length >= 1) {
      career = findCareerInDatabase(detectedCareers[0]);
    }

    if (!career) {
      career = CAREERS_DATABASE.find(c => pLower.includes(c.name.toLowerCase()));
    }

    if (career) {
      const activitiesList = career.typicalActivities.slice(0, 5).map(a => `- ${a}`).join('\n');
      const envList = career.workEnvironments.join(', ');
      const skillsList = career.skillsToExplore.join(', ');
      const subjectsList = career.relatedSchoolSubjects.join(', ');
      const sampleExploration = career.explorationActivities[0] || 'thử làm nhiệm vụ mô phỏng nghề trong ứng dụng';
      const sampleQuestion = career.reflectionQuestions[0] || 'Em cảm thấy thế nào khi tìm hiểu công việc này?';

      return `Về nghề **${career.name}**:

### 1. Nghề này chủ yếu làm gì?
${career.summary}

### 2. Các hoạt động thường gặp
Trong công việc thực tế, người làm nghề thường thực hiện:
${activitiesList}

### 3. Môi trường làm việc & Kỹ năng liên quan
- **Môi trường:** ${envList}.
- **Môn học gắn liền:** ${subjectsList}.
- **Kỹ năng có thể rèn luyện:** ${skillsList}.

### 4. Điều này có ý nghĩa gì cho hành trình khám phá của em?
Em không cần phải giỏi toàn bộ các kỹ năng trên ngay lập tức. Đây là những điểm tựa để em quan sát xem bản thân có hứng thú với việc rèn luyện những kỹ năng đó trong tương lai hay không.

### 5. Hoạt động em có thể thử ngay tuần này
- **Trải nghiệm nhỏ:** Em hãy thử ${sampleExploration}.
- **Tự hỏi bản thân:** "${sampleQuestion}"

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
    } else {
      // Nghề ngoài cơ sở dữ liệu (Section XLI - Test Unknown Career)
      return `Về nghề em đang quan tâm:

1. **Giới hạn hệ thống:** Hiện tại hệ thống "Khám Phá Nghề Nghiệp" tập trung dữ liệu chuyên sâu vào 30 nghề tiêu biểu thuộc các lĩnh vực giáo dục, công nghệ, y tế, nông nghiệp, du lịch và sản xuất tại cấp THCS và **chưa có dữ liệu chi tiết về nghề này**.
2. **Không suy đoán thiếu căn cứ:** Để đảm bảo tính chính xác và an toàn thông tin cho học sinh, hệ thống không tự ý đưa ra các mô tả chưa qua thẩm định sư phạm về nghề nằm ngoài cơ sở dữ liệu.
3. **Gợi ý bước tiếp theo:**
   - Em có thể tìm hiểu thêm thông tin chính thống từ thầy cô giáo phụ trách hướng nghiệp hoặc tài liệu HĐTN-HN lớp 9.
   - Tham khảo cổng thông tin hướng nghiệp của Bộ Giáo dục & Đào tạo.
   - Thử khám phá các nhóm nghề liên quan đang có sẵn trong **Thư viện nghề** của ứng dụng để mở rộng góc nhìn.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
    }
  }

  // 4. GIẢI THÍCH KẾT QUẢ HOLLAND (Section VII & Section XXXIII)
  if (category === 'holland_explanation' || pLower.includes('holland') || pLower.includes('riasec') || pLower.includes('kết quả của em')) {
    const top = context?.topGroups && context.topGroups.length > 0 ? context.topGroups.join(', ') : 'S (Xã hội) & I (Nghiên cứu)';
    return `Giải thích chi tiết kết quả nhóm sở thích Holland (RIASEC) của em:

### 1. Ứng dụng đã ghi nhận những gì?
Trong bài khảo sát 36 hoạt động khám phá, hệ thống ghi nhận em có mức độ hứng thú nổi trội ở nhóm **${top}**.

### 2. Ý nghĩa của các nhóm sở thích này
- **Nhóm sở thích mô tả dạng hoạt động em thích làm:** Ví dụ, nhóm Xã hội (S) gắn liền với việc hướng dẫn, lắng nghe, chăm sóc hoặc phối hợp cùng người khác; nhóm Nghiên cứu (I) gắn liền với việc quan sát, suy luận logic và tìm lời giải cho các hiện tượng; nhóm Kỹ thuật (R) gắn liền với thao tác máy móc, công cụ thực tế.
- **Ví dụ hoạt động tương ứng:** Khi làm bài tập nhóm, người thích nhóm S thường hào hứng với việc phân công, động viên bạn bè, trong khi người thích nhóm I lại hào hứng với việc tìm tài liệu và kiểm chứng thông tin.

### 3. Điều này KHÔNG có nghĩa là gì?
- Đây **hoàn toàn không phải là trắc nghiệm IQ hay đánh giá năng lực cố định**.
- Đây **không phải là chỉ định ép buộc** em phải làm một nghề cụ thể nào trong tương lai.
- Sở thích của lứa tuổi 14–15 vẫn đang tiếp tục phát triển và có thể mở rộng thêm khi em được cọ xát với nhiều trải nghiệm mới.

### 4. Em có thể làm gì tiếp theo?
- Ghé thăm mục **Vùng khám phá** để xem các lĩnh vực liên quan được gợi ý.
- Chọn thử 1 bài mô phỏng nghề trong **Thư viện nghề** để tự mình kiểm chứng xem cảm giác thực tế có giống như khi trả lời câu hỏi trắc nghiệm hay không.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 5. TẠI SAO GỢI Ý XUẤT HIỆN? (Section VIII & Section XXXI)
  if (category === 'why_suggestion' || pLower.includes('tại sao') || pLower.includes('vì sao')) {
    const topStr = context?.topGroups && context.topGroups.length > 0 ? context.topGroups.join(', ') : 'nhóm sở thích nổi bật trong bài trắc nghiệm';
    const areasStr = context?.wantToExploreAreas && context.wantToExploreAreas.length > 0 ? context.wantToExploreAreas.join(', ') : 'lĩnh vực em đã tự chọn';
    const savedStr = context?.savedCareerNames && context.savedCareerNames.length > 0 ? context.savedCareerNames.join(', ') : 'nghề em đã lưu trong thư viện';

    return `Lý do các gợi ý nghề nghiệp xuất hiện trong hồ sơ của em:

Gợi ý xuất hiện nhờ vào **sự kết hợp của 3 tín hiệu thực tế** mà chính em đã tạo ra:

1. **Tín hiệu sở thích Holland:** Dựa trên các câu hỏi em đã trả lời, hệ thống nhận thấy xu hướng hứng thú của em đối với ${topStr}.
2. **Lựa chọn chủ động của em:** Em đã đánh dấu quan tâm đến ${areasStr}.
3. **Dữ liệu tương tác thực tế:** Em đã tìm đọc hoặc lưu lại các nghề như ${savedStr}.

### Ý nghĩa sư phạm quan trọng
Ba thông tin này chỉ giải thích **vì sao lĩnh vực được đưa ra làm điểm bắt đầu thuận tiện** để em khám phá. Chúng **hoàn toàn không chứng minh đây là nghề duy nhất hay phù hợp nhất với em**.

### Bước tiếp theo em nên làm
Em hãy chọn 1 nhiệm vụ mô phỏng của một nghề trong lĩnh vực này và trải nghiệm khoảng 10–15 phút. Sau đó tự đánh giá xem mình có thực sự muốn tìm hiểu tiếp hay muốn chuyển sang một lĩnh vực khác.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 6. EM NÊN CHỌN NGHỀ GÌ? (Section X)
  if (category === 'which_career_to_choose' || pLower.includes('chọn nghề gì') || pLower.includes('chọn ngành nào')) {
    const topGroupsStr = context?.topGroups && context.topGroups.length > 0 ? context.topGroups.join(', ') : 'các nhóm sở thích em quan tâm';
    return `Về băn khoăn "Em nên chọn nghề gì lúc này?":

### 1. Quyền tự quyết thuộc về em
Trợ lý AI **tuyệt đối không quyết định nghề thay em**, và ở giai đoạn lớp 9 (14–15 tuổi), em cũng **chưa cần phải chốt ngay một nghề cố định**. Mục tiêu chính lúc này là thu hẹp các hướng đáng để tiếp tục tìm hiểu.

### 2. Những tín hiệu em đang có
- Em đã nhận diện được nhóm sở thích ban đầu (${topGroupsStr}).
- Thế giới nghề nghiệp rất rộng mở và một nhóm sở thích có thể dẫn đến hàng chục nghề khác nhau.

### 3. Các hướng em có thể thử tiếp theo
1. **Khám phá sâu 1 nghề:** Đọc kỹ thông tin về hoạt động hằng ngày và môi trường làm việc của nghề em tò mò nhất.
2. **Thử trải nghiệm mô phỏng:** Thực hiện 1 Career Mission trong ứng dụng để cảm nhận thử thách thực tế.
3. **Trao đổi với gia đình và thầy cô:** Chia sẻ những gì em cảm thấy hào hứng ở trường để lắng nghe lời khuyên từ những người đi trước.

Thay vì lo lắng tìm một câu trả lời duy nhất ngay hôm nay, hãy coi đây là hành trình từng bước tích lũy trải nghiệm!

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 7. EM KHÔNG BIẾT MÌNH THÍCH GÌ (Section XI)
  if (category === 'unclear_interest' || pLower.includes('không biết mình thích gì') || pLower.includes('mông lung')) {
    return `Cảm giác chưa biết mình thích gì ở lứa tuổi lớp 9 là **hoàn toàn bình thường và rất phổ biến**:

Nhiều bạn học sinh cũng có cảm giác giống em vì các em chưa có cơ hội được thử nhiều công việc thực tế ngoài đời sống. Em chưa cần phải chọn nghề ngay hôm nay.

### 3 bước đơn giản em có thể bắt đầu ngay:
1. **Bắt đầu từ hoạt động nhỏ thường ngày:** Để ý xem khi ở trường hoặc ở nhà, em thấy thoải mái hơn khi làm việc một mình, làm việc với nhóm bạn, hay khi được tự tay sửa chữa, vẽ hoặc sắp xếp đồ đạc.
2. **Thử 2 nghề có tính chất rất khác nhau:** Ví dụ thử 1 nhiệm vụ liên quan đến công nghệ (kỹ thuật, logic) và 1 nhiệm vụ liên quan đến giáo dục/y tế (con người, giao tiếp). Sự đối lập này sẽ giúp em nhận ra mình nghiêng về dạng hoạt động nào hơn.
3. **Ghi lại cảm nhận sau trải nghiệm:** Không cần chấm điểm đúng sai, chỉ cần ghi: *"Phần nào làm mình thấy chán? Phần nào làm mình thấy tò mò?"*

Em muốn bắt đầu thử một nhiệm vụ mô phỏng ngắn ngay bây giờ không?

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 8. MÔN HỌC Ở TRƯỜNG (Section XII)
  if (category === 'school_subject' || pLower.includes('môn') || pLower.includes('học chưa tốt')) {
    return `Về mối liên hệ giữa môn học ở trường và định hướng nghề nghiệp:

### 1. Một môn học không quyết định toàn bộ nghề nghiệp
Kết quả học tập của một môn học ở cấp THCS **không phải là thước đo cố định** cho việc em có thể làm được một công việc trong tương lai hay không. Năng lực học tập hoàn toàn có thể cải thiện theo thời gian (Growth Mindset).

### 2. Vai trò thực tế của kiến thức nhà trường
Trong mỗi nghề nghiệp, kiến thức môn học thường được ứng dụng ở những khía cạnh rất cụ thể:
- Ví dụ, với ngành Công nghệ thông tin, môn Toán giúp em rèn luyện thói quen tư duy tuần tự và suy luận logic. Em không nhất thiết phải đạt điểm 10 môn Toán mới có thể tìm hiểu về máy tính hay lập trình.
- Kỹ năng kiên nhẫn tìm lỗi, khả năng tự tra cứu tài liệu và tinh thần làm việc nhóm cũng quan trọng không kém.

### 3. Lời khuyên dành cho em
- Thử bắt đầu bằng một bài thực hành nhỏ (như tìm hiểu cách kết nối mạng máy tính hoặc thử một bài lập trình trực quan đơn giản).
- Đừng để một vài điểm số chưa như ý làm em tự giới hạn cơ hội tìm hiểu của chính mình.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 9. CÂU HỎI VỀ CHA MẸ / GIA ĐÌNH
  if (pLower.includes('bố mẹ') || pLower.includes('cha mẹ') || pLower.includes('gia đình') || pLower.includes('thuyết phục')) {
    return `Trao đổi về dự định nghề nghiệp với cha mẹ là một bước rất đáng trân trọng trong lứa tuổi THCS!

### Một số gợi ý để em trò chuyện thoải mái và tự tin:
1. **Chia sẻ những gì em thích làm:** Thay vì vội vàng nói "Con muốn làm nghề X", hãy kể với bố mẹ những hoạt động ở trường mà em thấy hào hứng (ví dụ: thích sửa đồ, thích vẽ, thích làm việc nhóm hoặc giúp bạn học).
2. **Cho bố mẹ xem hồ sơ khám phá:** Em có thể rủ bố mẹ cùng xem các nhóm sở thích và nhiệm vụ em đã thử trong ứng dụng này để bố mẹ hiểu quá trình tìm hiểu của em.
3. **Lắng nghe góc nhìn của bố mẹ:** Cha mẹ có nhiều kinh nghiệm sống và sự thấu hiểu thực tế. Hãy lắng nghe những băn khoăn của bố mẹ và cùng nhau thảo luận thêm.
4. **Nhớ rằng:** Đây là quá trình khám phá từng bước, em chưa cần phải quyết định ngay lập tức hôm nay.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
  }

  // 10. MẶC ĐỊNH CHUNG
  return `Chào em! Câu hỏi của em thể hiện tinh thần chủ động tìm hiểu rất tích cực.

Trong giai đoạn lớp 9, mục tiêu quan trọng nhất không phải là "chốt" ngay một nghề, mà là **mở rộng hiểu biết về thế giới nghề nghiệp** và nhận diện các dạng hoạt động em thực sự thấy hứng thú.

### Một số bước tiếp theo em có thể thực hiện:
- Ghé thăm **Thư viện nghề** để đọc thông tin về hoạt động thực tế của các nghề em tò mò.
- Chọn thử 1 nhiệm vụ mô phỏng trong mục **Nhiệm vụ** để kiểm tra cảm nhận của chính mình.
- Tự do ghi lại cảm xúc và suy nghĩ sau mỗi lần trải nghiệm vào hồ sơ cá nhân.

⚠️ *${MANDATORY_DISCLAIMER_TEXT}*`;
}

/**
 * Gửi tin nhắn tới Gemini API (với Completeness Validator, Repair 1 lần và Rich Fallback)
 */
export async function sendCareerAiMessage(
  userText: string,
  context?: CareerAiContext,
  chatHistory: { role: 'user' | 'model'; text: string }[] = []
): Promise<CareerAiChatResponse> {
  // 1. Kiểm duyệt và lọc PII ở phía học sinh
  const auditResult = auditStudentPrompt(userText);
  let piiNotice = '';
  if (auditResult.piiWarningTriggered) {
    piiNotice = '\n*(Lưu ý: Ứng dụng đã tự động bảo vệ thông tin cá nhân của em. Em không cần nhập số điện thoại hoặc email khi trò chuyện.)*\n\n';
  }

  let prefixNotice = '';
  if (auditResult.preemptiveAdvice) {
    prefixNotice = `> **Gợi ý cho em:** ${auditResult.preemptiveAdvice}\n\n`;
  }

  const followUpQuestions = generateFollowUpSuggestions(auditResult.category, auditResult.detectedCareers);

  const apiKey = process.env.GEMINI_API_KEY || (typeof window !== 'undefined' && (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY);

  // Nếu không có API Key, sử dụng ngay Rich Fallback được tra cứu từ CAREERS_DATABASE
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const localContent = generateStructuredLocalResponse(
      auditResult.sanitizedText, 
      context, 
      auditResult.category, 
      auditResult.detectedCareers
    );
    const finalContent = `${piiNotice}${prefixNotice}${localContent}`;
    return {
      success: true,
      content: finalContent,
      isAiGenerated: false,
      disclaimer: MANDATORY_DISCLAIMER_TEXT,
      piiWarning: auditResult.piiWarningTriggered,
      category: auditResult.category,
      followUpQuestions,
      wordCount: countWords(finalContent)
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const contextPrompt = buildMinimalContextPrompt(context);
    
    // Chuẩn bị contents
    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    // Chèn lịch sử gần nhất (tối đa 4 lượt thoại gần nhất)
    const recentHistory = chatHistory.slice(-4);
    for (const h of recentHistory) {
      contents.push({
        role: h.role,
        parts: [{ text: h.text }]
      });
    }

    // Câu hỏi hiện tại kèm ngữ cảnh tối thiểu
    const fullPrompt = `${contextPrompt}\nCâu hỏi của học sinh: ${auditResult.sanitizedText}`;
    contents.push({
      role: 'user',
      parts: [{ text: fullPrompt }]
    });

    const response = await ai.models.generateContent({
      model: AI_CONFIG.model,
      contents,
      config: {
        systemInstruction: AI_CONFIG.systemInstruction,
        temperature: AI_CONFIG.temperature,
        maxOutputTokens: AI_CONFIG.maxOutputTokens
      }
    });

    let rawText = response.text || '';
    if (!rawText.trim()) {
      throw new Error('Empty AI response');
    }

    // Hậu kiểm duyệt câu trả lời
    let sanitizedOutput = auditAndSanitizeAiResponse(rawText);

    // KIỂM TRA ĐỘ ĐẦY ĐỦ (Section XXII - Minimum Completeness Validator)
    const completeness = validateResponseCompleteness(
      auditResult.category, 
      sanitizedOutput.safeText, 
      auditResult.detectedCareers
    );

    // NẾU CÂU TRẢ LỜI QUÁ NGẮN HOẶC THIẾU Ý: THỰC HIỆN 1 REPAIR REQUEST (Section XXIII & XXIV)
    if (completeness.needsRepair) {
      try {
        const repairPrompt = `Your previous answer was too short or incomplete.

Rewrite it for a Vietnamese grade-9 student.

Provide:
- a direct answer (1–3 sentences);
- clear explanation (2–4 structured points);
- concrete examples where appropriate;
- why the information matters for career exploration;
- 1–3 practical next steps.

Do not change any supplied algorithmic data.
Do not infer ability.
Do not state career compatibility percentages.
Do not make a career decision for the student.

Aim for a complete, structured and easy-to-read response (around 180–350 Vietnamese words).`;

        const repairResponse = await ai.models.generateContent({
          model: AI_CONFIG.model,
          contents: [
            ...contents,
            { role: 'model', parts: [{ text: rawText }] },
            { role: 'user', parts: [{ text: repairPrompt }] }
          ],
          config: {
            systemInstruction: AI_CONFIG.systemInstruction,
            temperature: AI_CONFIG.temperature,
            maxOutputTokens: AI_CONFIG.maxOutputTokens
          }
        });

        const repairedText = repairResponse.text || '';
        if (repairedText.trim()) {
          const repairedSanitized = auditAndSanitizeAiResponse(repairedText);
          const secondCheck = validateResponseCompleteness(
            auditResult.category, 
            repairedSanitized.safeText, 
            auditResult.detectedCareers
          );
          if (secondCheck.isComplete) {
            sanitizedOutput = repairedSanitized;
          }
        }
      } catch (repairErr) {
        console.warn('AI response repair failed, keeping audited version or fallback:', repairErr);
      }
    }

    // Nếu sau repair mà vẫn quá ngắn (< 60 từ) và là câu hỏi cần giải thích sâu, bổ sung từ rich fallback
    if (countWords(sanitizedOutput.safeText) < 60 && auditResult.category !== 'general') {
      const richFallback = generateStructuredLocalResponse(
        auditResult.sanitizedText, 
        context, 
        auditResult.category, 
        auditResult.detectedCareers
      );
      return {
        success: true,
        content: `${piiNotice}${prefixNotice}${richFallback}`,
        isAiGenerated: false,
        disclaimer: MANDATORY_DISCLAIMER_TEXT,
        piiWarning: auditResult.piiWarningTriggered,
        category: auditResult.category,
        followUpQuestions,
        wordCount: countWords(richFallback)
      };
    }

    const finalContent = `${piiNotice}${prefixNotice}${sanitizedOutput.safeText}`;

    return {
      success: true,
      content: finalContent,
      isAiGenerated: true,
      disclaimer: MANDATORY_DISCLAIMER_TEXT,
      piiWarning: auditResult.piiWarningTriggered,
      category: auditResult.category,
      followUpQuestions,
      wordCount: countWords(finalContent)
    };
  } catch (err) {
    console.warn('Gemini API request failed, falling back to rich local guidance:', err);
    const localContent = generateStructuredLocalResponse(
      auditResult.sanitizedText, 
      context, 
      auditResult.category, 
      auditResult.detectedCareers
    );
    const finalContent = `${piiNotice}${prefixNotice}${localContent}`;
    return {
      success: true,
      content: finalContent,
      isAiGenerated: false,
      disclaimer: MANDATORY_DISCLAIMER_TEXT,
      piiWarning: auditResult.piiWarningTriggered,
      category: auditResult.category,
      followUpQuestions,
      wordCount: countWords(finalContent)
    };
  }
}

/**
 * Trợ lý phản tư sau nhiệm vụ mô phỏng nghề nghiệp
 */
export async function getCareerReflectionGuidance(
  careerName: string,
  userReflection: string,
  selfReportedScore: number,
  context?: CareerAiContext
): Promise<CareerAiChatResponse> {
  const prompt = `Em vừa thử trải nghiệm mô phỏng vai trò "${careerName}". Em tự đánh giá mức độ hứng thú muốn tìm hiểu tiếp là ${selfReportedScore}/5. Cảm nhận của em: "${userReflection || 'Em thấy hoạt động này khá thú vị nhưng muốn tìm hiểu thêm.'}". Hãy phản hồi và gợi mở thêm cho em.`;

  return sendCareerAiMessage(prompt, {
    ...context,
    currentExploredCareerName: careerName
  });
}

/**
 * Gợi ý Kế hoạch hành động 2 tuần tới qua Gemini AI
 */
export async function generateAiActionPlanGoals(
  context?: CareerAiContext
): Promise<Array<{
  title: string;
  description: string;
  timeframe: string;
  category: 'research' | 'interview' | 'video' | 'mission' | 'subject';
}>> {
  const fallbackGoals = [
    {
      title: 'Xem 1 video trải nghiệm thực tế về lĩnh vực em quan tâm',
      description: 'Dành 15-20 phút xem một video phóng sự về một ngày làm việc điển hình và ghi lại 2 điểm thú vị.',
      timeframe: 'Trong tuần này',
      category: 'video' as const
    },
    {
      title: 'Hỏi chuyện người lớn về kinh nghiệm học tập và chọn việc',
      description: 'Trò chuyện 10-15 phút cùng cha mẹ, thầy cô hoặc người thân về lý do họ gắn bó với công việc hiện tại.',
      timeframe: 'Trong 2 tuần tới',
      category: 'interview' as const
    },
    {
      title: 'Gắn kết môn học trên lớp với ứng dụng nghề nghiệp',
      description: 'Trong tuần này, chú ý tìm hiểu kiến thức ở môn học yêu thích được ứng dụng thực tế vào những công việc nào.',
      timeframe: 'Trong 2 tuần tới',
      category: 'subject' as const
    },
    {
      title: 'Thử sức 1 nhiệm vụ mô phỏng nghề mới trên ứng dụng',
      description: 'Chọn một vai trò nghề nghiệp mà em chưa từng thử để cảm nhận xem mình có hứng thú hay không.',
      timeframe: 'Trong tuần này',
      category: 'mission' as const
    }
  ];

  const apiKey = process.env.GEMINI_API_KEY || (typeof window !== 'undefined' && (window as unknown as { GEMINI_API_KEY?: string }).GEMINI_API_KEY);
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return fallbackGoals;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const topStr = context?.topGroups?.join(', ') || 'Nghiên cứu & Xã hội';
    const careersStr = context?.savedCareerNames?.join(', ') || 'các nghề thuộc nhóm sở thích';
    const areasStr = context?.wantToExploreAreas?.join(', ') || 'chưa xác định';

    const prompt = `Bạn là Trợ lý Giáo dục hướng nghiệp THCS. 
Dựa trên hồ sơ khám phá ẩn danh của học sinh:
- Nhóm sở thích nổi trội: ${topStr}
- Nghề học sinh quan tâm: ${careersStr}
- Lĩnh vực muốn tìm hiểu thêm: ${areasStr}

Hãy gợi ý 4 mục tiêu hành động tìm hiểu thực tế, an toàn, vừa sức trong 1-2 tuần tới cho học sinh THCS (lớp 8, lớp 9).
TUÂN THỦ:
- Không áp đặt nghề nghiệp hay khuyên học sinh "chốt nghề".
- Khuyến khích gắn kết môn học, quan sát thực tế, hỏi chuyện người lớn thân cận, xem tư liệu giáo dục.
- Trả về JSON duy nhất là mảng 4 object:
[
  {
    "title": "Tên ngắn gọn của mục tiêu (dưới 60 ký tự)",
    "description": "Mô tả cụ thể học sinh nên làm gì (1-2 câu, dưới 120 ký tự)",
    "timeframe": "Trong tuần này" hoặc "Trong 2 tuần tới",
    "category": "video" hoặc "interview" hoặc "research" hoặc "mission" hoặc "subject"
  }
]
CHỈ TRẢ VỀ JSON HỢP LỆ, KHÔNG CÓ BẤT KỲ VĂN BẢN NÀO NGOÀI JSON.`;

    const response = await ai.models.generateContent({
      model: AI_CONFIG.model,
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: AI_CONFIG.systemInstruction,
        temperature: 0.3,
        responseMimeType: 'application/json'
      }
    });

    const text = response.text?.trim() || '';
    if (!text) return fallbackGoals;

    const parsed = JSON.parse(text);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.slice(0, 4).map((item: any) => ({
        title: String(item.title || 'Mục tiêu tìm hiểu'),
        description: String(item.description || 'Tìm hiểu thêm thông tin thực tế.'),
        timeframe: item.timeframe === 'Trong tuần này' ? 'Trong tuần này' : 'Trong 2 tuần tới',
        category: ['research', 'interview', 'video', 'mission', 'subject'].includes(item.category)
          ? item.category
          : 'research'
      }));
    }
    return fallbackGoals;
  } catch (err) {
    console.warn('Failed to generate AI action plan goals:', err);
    return fallbackGoals;
  }
}
