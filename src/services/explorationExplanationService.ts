import { ExplorationEvidence } from '../types';
import { HOLLAND_GROUPS_DETAIL } from '../data/hollandQuestions';
import { HollandCategory } from '../types';

/**
 * RULE-BASED EXPLANATION GENERATOR (MỤC XLVI)
 * 100% Rule-based, không gọi AI, ngôn ngữ trong sáng tôn trọng học sinh.
 */
export function generateSuggestionExplanation(
  areaTitle: string,
  evidence: ExplorationEvidence[],
  topInterestGroups: HollandCategory[]
): string {
  const hasStudentSelect = evidence.some(e => e.type === 'student_selected_area');
  const hasSavedCareer = evidence.some(e => e.type === 'saved_career');
  const hasExploreMore = evidence.some(e => e.type === 'career_explore_more');
  const hasHolland = evidence.some(e => e.type === 'holland_interest');

  const savedEv = evidence.find(e => e.type === 'saved_career');
  const exploreMoreEv = evidence.find(e => e.type === 'career_explore_more');

  // Trường hợp cả học sinh chủ động chọn lẫn có Holland
  if (hasStudentSelect && hasHolland) {
    return `Lĩnh vực này xuất hiện vì em đã chủ động chọn muốn tìm hiểu thêm, đồng thời nó có những hoạt động liên quan đến các nhóm sở thích đang nổi bật trong lần khám phá hiện tại.`;
  }

  // Trường hợp chỉ do học sinh chủ động chọn
  if (hasStudentSelect && !hasHolland) {
    return `Lĩnh vực này xuất hiện vì em đã chủ động chọn muốn tìm hiểu. Sự tò mò và quyền chủ động của em là điểm khởi đầu quan trọng nhất để khám phá.`;
  }

  // Trường hợp có nghề đã lưu
  if (hasSavedCareer) {
    const careerName = savedEv?.details ? ` (${savedEv.details})` : '';
    if (hasHolland) {
      return `Lĩnh vực này xuất hiện vì em đã lưu nghề để tìm hiểu thêm${careerName}, đồng thời lĩnh vực này có liên hệ với các nhóm hoạt động em quan tâm.`;
    }
    return `Lĩnh vực này xuất hiện vì em đã lưu nghề thuộc lĩnh vực này${careerName} vào danh sách muốn tìm hiểu thêm.`;
  }

  // Trường hợp chọn "Muốn tìm hiểu thêm" sau khi đọc chi tiết nghề
  if (hasExploreMore) {
    const careerName = exploreMoreEv?.details ? ` (${exploreMoreEv.details})` : '';
    return `Lĩnh vực này xuất hiện vì sau khi đọc thông tin nghề${careerName}, em đã chọn muốn tìm hiểu thêm về nhóm công việc này.`;
  }

  // Trường hợp chỉ từ liên hệ Holland
  if (hasHolland) {
    return `Lĩnh vực này xuất hiện vì một số hoạt động của nó có liên hệ với những nhóm hoạt động em đang quan tâm trong bài khám phá sở thích.`;
  }

  return `Lĩnh vực này là một hướng khám phá để em mở rộng hiểu biết về thế giới nghề nghiệp.`;
}

/**
 * Tạo danh sách các dòng lý do chi tiết cho accordion "Vì sao xuất hiện?" (Mục XXIII)
 */
export function getDetailedReasonLines(
  evidence: ExplorationEvidence[],
  areaRelatedGroups: HollandCategory[],
  topInterestGroups: HollandCategory[]
): string[] {
  const lines: string[] = [];

  // 1. Nhóm Holland trùng
  const matchingGroups = areaRelatedGroups.filter(g => topInterestGroups.includes(g));
  matchingGroups.forEach(g => {
    const groupName = HOLLAND_GROUPS_DETAIL[g]?.vietnameseTitle || g;
    lines.push(`Em đang quan tâm đến nhóm hoạt động “${groupName}”.`);
  });

  // 2. Học sinh trực tiếp chọn
  const hasStudentSelect = evidence.some(e => e.type === 'student_selected_area');
  if (hasStudentSelect) {
    lines.push('Em đã chủ động chọn muốn tìm hiểu lĩnh vực này trong hồ sơ khám phá.');
  }

  // 3. Nghề đã lưu
  const savedEv = evidence.find(e => e.type === 'saved_career');
  if (savedEv) {
    if (savedEv.details) {
      lines.push(`Em đã lưu nghề “${savedEv.details}” vào danh sách muốn tìm hiểu thêm.`);
    } else {
      lines.push('Em đã lưu ít nhất một nghề thuộc lĩnh vực này vào danh sách muốn tìm hiểu thêm.');
    }
  }

  // 4. Nghề chọn explore_more
  const exploreMoreEv = evidence.find(e => e.type === 'career_explore_more');
  if (exploreMoreEv) {
    if (exploreMoreEv.details) {
      lines.push(`Sau khi đọc thông tin nghề “${exploreMoreEv.details}”, em đã chọn muốn tìm hiểu thêm.`);
    } else {
      lines.push('Sau khi đọc thông tin nghề trong lĩnh vực này, em đã chọn muốn tìm hiểu thêm.');
    }
  }

  // Nếu không có lý do cụ thể nào (ví dụ chưa có dữ liệu)
  if (lines.length === 0) {
    lines.push('Lĩnh vực này được mở để em tự do bắt đầu tìm hiểu theo sự tò mò của mình.');
  }

  return lines;
}
