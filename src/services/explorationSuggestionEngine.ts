/**
 * EXPLORATION SUGGESTION ENGINE (MODULE 05)
 * 
 * "GỢI Ý HƯỚNG KHÁM PHÁ TIẾP THEO BẰNG RULE-BASED ENGINE MINH BẠCH"
 * 
 * TUÂN THỦ NGHIÊM NGẶT:
 * - 100% Rule-based Logic, deterministic (không dùng Math.random, không gọi AI/Gemini).
 * - Không có career fit score, match percentage hay ranking nghề.
 * - Ưu tiên quyền chủ động của học sinh hơn thuật toán:
 *   PRIORITY 1: Học sinh trực tiếp chọn muốn tìm hiểu (wantToExplore).
 *   PRIORITY 2: Học sinh chủ động lưu nghề / chọn explore_more.
 *   PRIORITY 3: Liên hệ Holland (interleaved groups).
 * - Xử lý Broad-interest (khoảng cách max-min <= 3đ) và Holland ties.
 * - Cho phép học sinh luôn xem được tất cả các lĩnh vực.
 */

import { StudentProfile, HollandCategory } from '../types';
import { 
  ExplorationSuggestion, 
  ExplorationSuggestionSet, 
  ExplorationEvidence 
} from '../types/explorationSuggestion';
import { EXPLORATION_AREAS } from './interpretationService';
import { CAREERS_DATABASE } from '../data/careers';
import { AREA_EXPLORATION_ACTIONS } from '../data/explorationRules';
import { generateSuggestionExplanation } from './explorationExplanationService';

export function generateExplorationSuggestions(profile: StudentProfile | null): ExplorationSuggestionSet {
  const generatedAt = new Date().toISOString();

  // 1. Thu thập dữ liệu được phép sử dụng từ profile
  const hollandResult = profile?.hollandResult;
  const scores = hollandResult?.scores;
  const topInterestGroups = hollandResult?.topInterestGroups || [];
  const wantToExplore = profile?.studentReflections?.wantToExplore || [];
  const savedCareerIds = profile?.savedCareerIds || [];
  const careerPreferences = profile?.careerPreferences || [];

  // 2. Xác định hồ sơ broad-interest (max - min <= 3)
  let isBroadInterest = false;
  if (scores) {
    const values = [scores.R, scores.I, scores.A, scores.S, scores.E, scores.C];
    const maxVal = Math.max(...values);
    const minVal = Math.min(...values);
    if (maxVal - minVal <= 3) {
      isBroadInterest = true;
    }
  }

  // 3. Chuẩn bị bảng bằng chứng cho 9 lĩnh vực
  // Key: areaId -> danh sách bằng chứng
  const evidenceMap = new Map<string, ExplorationEvidence[]>();
  EXPLORATION_AREAS.forEach(area => {
    evidenceMap.set(area.id, []);
  });

  // A. BẰNG CHỨNG TỪ WANT TO EXPLORE (ƯU TIÊN 1)
  // wantToExplore có thể lưu tiêu đề tiếng Việt hoặc ID lĩnh vực
  wantToExplore.forEach(selectedItem => {
    const targetArea = EXPLORATION_AREAS.find(
      a => a.id === selectedItem || a.title.toLowerCase() === selectedItem.toLowerCase()
    );
    if (targetArea) {
      const list = evidenceMap.get(targetArea.id)!;
      if (!list.some(e => e.type === 'student_selected_area')) {
        list.push({
          type: 'student_selected_area',
          areaId: targetArea.id,
          sourceLabel: 'Em đã chủ động chọn muốn tìm hiểu lĩnh vực này'
        });
      }
    }
  });

  // B. BẰNG CHỨNG TỪ NGHỀ ĐÃ LƯU (SAVED CAREERS - ƯU TIÊN 2)
  savedCareerIds.forEach(careerId => {
    const career = CAREERS_DATABASE.find(c => c.id === careerId);
    if (career && evidenceMap.has(career.explorationAreaId)) {
      const list = evidenceMap.get(career.explorationAreaId)!;
      const existing = list.find(e => e.type === 'saved_career');
      if (existing) {
        // Nếu đã có, bổ sung tên nghề vào details nếu chưa có
        if (existing.details && !existing.details.includes(career.name)) {
          existing.details += `, ${career.name}`;
        }
      } else {
        list.push({
          type: 'saved_career',
          areaId: career.explorationAreaId,
          sourceLabel: 'Em đã lưu một nghề thuộc lĩnh vực này',
          details: career.name
        });
      }
    }
  });

  // C. BẰNG CHỨNG TỪ CAREER PREFERENCES: EXPLORE MORE (ƯU TIÊN 2)
  careerPreferences.forEach(pref => {
    if (pref.response === 'explore_more') {
      const career = CAREERS_DATABASE.find(c => c.id === pref.careerId);
      if (career && evidenceMap.has(career.explorationAreaId)) {
        const list = evidenceMap.get(career.explorationAreaId)!;
        if (!list.some(e => e.type === 'career_explore_more' && e.details === career.name)) {
          list.push({
            type: 'career_explore_more',
            areaId: career.explorationAreaId,
            sourceLabel: 'Sau khi đọc thông tin nghề, em đã chọn muốn tìm hiểu thêm',
            details: career.name
          });
        }
      }
    }
  });

  // D. BẰNG CHỨNG TỪ HOLLAND (ƯU TIÊN 3)
  // Chỉ áp dụng nếu không phải broad-interest (theo mục XVII: nếu broad-interest thì không để Holland chi phối)
  if (!isBroadInterest && topInterestGroups.length > 0) {
    const topSet = new Set<HollandCategory>(topInterestGroups);
    EXPLORATION_AREAS.forEach(area => {
      const hasOverlap = area.relatedGroups.some(g => topSet.has(g));
      if (hasOverlap) {
        const list = evidenceMap.get(area.id)!;
        if (!list.some(e => e.type === 'holland_interest')) {
          list.push({
            type: 'holland_interest',
            areaId: area.id,
            sourceLabel: 'Lĩnh vực này có nhiều hoạt động liên quan đến các nhóm sở thích em đang quan tâm'
          });
        }
      }
    });
  }

  // 4. Helper tạo ExplorationSuggestion cho một areaId
  const createSuggestion = (areaId: string): ExplorationSuggestion => {
    const area = EXPLORATION_AREAS.find(a => a.id === areaId)!;
    const ev = evidenceMap.get(areaId) || [];

    // Chọn 2-3 nghề ví dụ trong area (ưu tiên saved career nếu có, sau đó theo thứ tự ổn định trong CSDL)
    const careersInArea = CAREERS_DATABASE.filter(c => c.explorationAreaId === areaId);
    
    // Sắp xếp nghề ví dụ: đưa saved careers lên đầu, loại trừ tạm thời các nghề 'explore_others_first'
    const exploreOthersFirstIds = new Set(
      careerPreferences.filter(p => p.response === 'explore_others_first').map(p => p.careerId)
    );
    const sortedCareers = [...careersInArea].sort((a, b) => {
      const aSaved = savedCareerIds.includes(a.id) ? 1 : 0;
      const bSaved = savedCareerIds.includes(b.id) ? 1 : 0;
      if (aSaved !== bSaved) return bSaved - aSaved;

      const aAvoid = exploreOthersFirstIds.has(a.id) ? 1 : 0;
      const bAvoid = exploreOthersFirstIds.has(b.id) ? 1 : 0;
      return aAvoid - bAvoid;
    });

    const exampleCareerIds = sortedCareers.slice(0, 3).map(c => c.id);
    const hasMissionPriority = careersInArea.some(c => c.missionPriority === true);

    const explanation = generateSuggestionExplanation(area.title, ev, topInterestGroups);
    const actions = AREA_EXPLORATION_ACTIONS[areaId] || [
      'Tìm hiểu các hoạt động thường ngày của nghề trong lĩnh vực',
      'Quan sát các công việc thực tế quanh em liên quan đến lĩnh vực này',
      'Trao đổi với thầy cô hoặc người thân về lĩnh vực này'
    ];

    return {
      areaId,
      areaTitle: area.title,
      evidence: ev,
      relatedCareers: exampleCareerIds,
      explanation,
      explorationActions: actions,
      hasMissionPriorityCareer: hasMissionPriority,
      generatedAt
    };
  };

  // 5. Phân loại theo thứ tự ưu tiên tín hiệu (Mục VIII, X, XX, XXI)
  // - studentInitiatedSuggestions: có student_selected_area, saved_career, hoặc career_explore_more
  // - primarySuggestions: các suggestion xuất phát từ Holland (mà chưa nằm trong studentInitiated)

  const studentInitiatedIds: string[] = [];
  const hollandOnlyIds: string[] = [];
  const noEvidenceIds: string[] = [];

  EXPLORATION_AREAS.forEach(area => {
    const ev = evidenceMap.get(area.id) || [];
    const isStudentInitiated = ev.some(
      e => e.type === 'student_selected_area' || e.type === 'saved_career' || e.type === 'career_explore_more'
    );
    const isHollandInterest = ev.some(e => e.type === 'holland_interest');

    if (isStudentInitiated) {
      studentInitiatedIds.push(area.id);
    } else if (isHollandInterest) {
      hollandOnlyIds.push(area.id);
    } else {
      noEvidenceIds.push(area.id);
    }
  });

  // Thứ tự deterministic trong studentInitiated:
  // Giữ trọn vẹn mọi lựa chọn chủ động của học sinh (Mục XXI: nếu học sinh chọn > 4 lĩnh vực thì không cắt bỏ)
  const studentInitiatedSuggestions = studentInitiatedIds.map(createSuggestion);

  // Gợi ý bắt đầu dựa trên Holland:
  // Nếu đã có nhiều student-initiated, giới hạn holland suggestions để tổng không quá tràn ngập,
  // nhưng đảm bảo tối đa khoảng 4 suggestion trong phần "Có thể bắt đầu khám phá từ..."
  const remainingSlots = Math.max(0, 4 - studentInitiatedSuggestions.length);
  const primaryIds = hollandOnlyIds.slice(0, Math.max(remainingSlots, 2));
  const primarySuggestions = primaryIds.map(createSuggestion);

  // Tất cả các lĩnh vực còn lại đưa vào otherAreas (Mục XXXI: Khám phá ngoài gợi ý)
  const usedIds = new Set([...studentInitiatedIds, ...primaryIds]);
  const otherAreas = EXPLORATION_AREAS.map(a => a.id).filter(id => !usedIds.has(id));

  return {
    studentInitiatedSuggestions,
    primarySuggestions,
    otherAreas,
    isBroadInterestProfile: isBroadInterest,
    generatedAt
  };
}
