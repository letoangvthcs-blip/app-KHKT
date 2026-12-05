/**
 * SCORING SERVICE (DETERMINISTIC ENGINE CHO MODULE 02: HOLLAND RIASEC)
 * 
 * TUYỆT ĐỐI KHÔNG SỬ DỤNG AI / GEMINI:
 * - 100% thuật toán deterministic client/app logic.
 * - Score(group) = tổng điểm của 6 câu thuộc group (min 6, max 30).
 * - Raw score hiển thị: ví dụ 23/30. Tuyệt đối KHÔNG chuẩn hóa thành % phù hợp nghề.
 * - Tie handling minh bạch: Lấy tất cả nhóm có điểm >= điểm của nhóm đứng thứ 3.
 *   Nếu vị trí 3 và 4 bằng nhau, topInterestGroups sẽ có 4 nhóm và ghi chú rõ ràng.
 */

import { HollandCategory, HollandScores, HollandAnswer, HollandQuestion } from '../types';
import { RAW_HOLLAND_QUESTIONS } from '../data/hollandQuestions';

export interface HollandScoringResult {
  scores: HollandScores;
  topInterestGroups: HollandCategory[];
  tiedGroupsNote?: string;
  isComplete: boolean;
  missingQuestionIds: string[];
  totalAnswered: number;
}

/**
 * Tính điểm RIASEC từ danh sách câu trả lời
 */
export function calculateHollandScoresFromAnswers(
  answers: Record<string, number>,
  questions: HollandQuestion[] = RAW_HOLLAND_QUESTIONS
): HollandScores {
  const scores: HollandScores = {
    R: 0,
    I: 0,
    A: 0,
    S: 0,
    E: 0,
    C: 0
  };

  for (const q of questions) {
    const val = answers[q.id];
    if (val !== undefined && val >= 1 && val <= 5) {
      scores[q.group] += val;
    }
  }

  return scores;
}

/**
 * Kiểm tra tính đầy đủ của bài trắc nghiệm (36 câu)
 */
export function validateHollandCompleteness(
  answers: Record<string, number>,
  questions: HollandQuestion[] = RAW_HOLLAND_QUESTIONS
): { isComplete: boolean; missingQuestionIds: string[]; totalAnswered: number } {
  const missingQuestionIds: string[] = [];
  let totalAnswered = 0;

  for (const q of questions) {
    const val = answers[q.id];
    if (val === undefined || val === null || val < 1 || val > 5) {
      missingQuestionIds.push(q.id);
    } else {
      totalAnswered++;
    }
  }

  return {
    isComplete: missingQuestionIds.length === 0,
    missingQuestionIds,
    totalAnswered
  };
}

/**
 * Thuật toán xếp hạng nhóm nổi bật có Tie Handling theo mục XVI:
 * Lấy tất cả các nhóm có điểm số >= điểm của vị trí thứ 3.
 * Nếu vị trí 3 và 4 đồng điểm => hiển thị cả 4 nhóm.
 */
export function determineTopInterestGroupsWithTieHandling(
  scores: HollandScores
): { topGroups: HollandCategory[]; tiedNote?: string } {
  const categories: HollandCategory[] = ['R', 'I', 'A', 'S', 'E', 'C'];

  // Sắp xếp các nhóm giảm dần theo điểm
  const sortedCategories = [...categories].sort((a, b) => {
    return scores[b] - scores[a];
  });

  // Điểm của vị trí thứ 3 (chỉ số index 2)
  const thirdPlaceScore = scores[sortedCategories[2]];

  // Lấy tất cả các nhóm có điểm >= điểm của vị trí thứ 3
  const topGroups = sortedCategories.filter(
    (group) => scores[group] >= thirdPlaceScore
  );

  let tiedNote: string | undefined = undefined;

  // Kiểm tra có đồng điểm ở top 1 và 2 không
  if (scores[sortedCategories[0]] === scores[sortedCategories[1]]) {
    tiedNote = 'Nhóm dẫn đầu có mức điểm tương đương nhau.';
  }

  // Kiểm tra nếu có đồng điểm vị trí thứ 3 khiến số lượng nhóm vượt quá 3
  if (topGroups.length > 3) {
    tiedNote = `Có ${topGroups.length} nhóm có điểm quan tâm cao nhất tương đương nhau (đồng điểm ở vị trí thứ 3).`;
  }

  return {
    topGroups,
    tiedNote
  };
}

/**
 * Chấm điểm toàn diện và trả về kết quả
 */
export function processHollandAssessment(
  answers: Record<string, number>,
  questions: HollandQuestion[] = RAW_HOLLAND_QUESTIONS
): HollandScoringResult {
  const validation = validateHollandCompleteness(answers, questions);
  const scores = calculateHollandScoresFromAnswers(answers, questions);
  const { topGroups, tiedNote } = determineTopInterestGroupsWithTieHandling(scores);

  return {
    scores,
    topInterestGroups: topGroups,
    tiedGroupsNote: tiedNote,
    isComplete: validation.isComplete,
    missingQuestionIds: validation.missingQuestionIds,
    totalAnswered: validation.totalAnswered
  };
}

/**
 * Dữ liệu mẫu phục vụ hiển thị ban đầu khi học sinh chưa hoàn thành trắc nghiệm
 */
export function createMockHollandScores(): HollandScores {
  return {
    R: 23,
    I: 26,
    A: 21,
    S: 24,
    E: 18,
    C: 19
  };
}

// Tương thích ngược với các import cũ nếu có
export function getTopInterestGroups(scores: HollandScores, limit: number = 3): HollandCategory[] {
  return determineTopInterestGroupsWithTieHandling(scores).topGroups;
}

/**
 * =========================================================================
 * BỘ TỰ KIỂM TRA (SELF-TEST / UNIT TEST) THEO MỤC XXII CỦA ĐẶC TẢ
 * Đảm bảo 7 test cases bắt buộc luôn hoạt động chuẩn xác:
 * - TEST 1: Tất cả R = 5 => R = 30
 * - TEST 2: Tất cả câu = 3 => R = I = A = S = E = C = 18
 * - TEST 3: Đúng 36 câu
 * - TEST 4: Mỗi group đúng 6 câu
 * - TEST 5: Không có question id trùng
 * - TEST 6: Không trả kết quả hoàn tất khi thiếu answer
 * - TEST 7: Tie handling (R: 25, I: 23, A: 20, S: 20, E: 18, C: 15 => top: R, I, A, S)
 * =========================================================================
 */
export function runHollandSelfTests(): { pass: boolean; testResults: { name: string; pass: boolean; details: string }[] } {
  const results: { name: string; pass: boolean; details: string }[] = [];

  // TEST 3: Kiểm tra đúng 36 câu
  const test3Pass = RAW_HOLLAND_QUESTIONS.length === 36;
  results.push({
    name: 'TEST 3: Kiểm tra tổng số 36 câu hỏi',
    pass: test3Pass,
    details: `Tổng số câu: ${RAW_HOLLAND_QUESTIONS.length}/36`
  });

  // TEST 4: Mỗi group đúng 6 câu
  const groupCounts: Record<string, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  RAW_HOLLAND_QUESTIONS.forEach(q => { groupCounts[q.group] = (groupCounts[q.group] || 0) + 1; });
  const test4Pass = Object.values(groupCounts).every(count => count === 6);
  results.push({
    name: 'TEST 4: Mỗi nhóm RIASEC có đúng 6 câu',
    pass: test4Pass,
    details: JSON.stringify(groupCounts)
  });

  // TEST 5: Không có question id trùng
  const idSet = new Set<string>();
  let hasDuplicateId = false;
  RAW_HOLLAND_QUESTIONS.forEach(q => {
    if (idSet.has(q.id)) hasDuplicateId = true;
    idSet.add(q.id);
  });
  const test5Pass = !hasDuplicateId && idSet.size === 36;
  results.push({
    name: 'TEST 5: Không có question ID trùng lặp',
    pass: test5Pass,
    details: `Số ID duy nhất: ${idSet.size}`
  });

  // TEST 1: Nếu tất cả câu R = 5 => R = 30
  const answersAllR5: Record<string, number> = {};
  RAW_HOLLAND_QUESTIONS.forEach(q => {
    answersAllR5[q.id] = q.group === 'R' ? 5 : 1;
  });
  const scoresR5 = calculateHollandScoresFromAnswers(answersAllR5);
  const test1Pass = scoresR5.R === 30 && scoresR5.I === 6;
  results.push({
    name: 'TEST 1: Điểm tối đa nhóm R khi 6 câu R = 5',
    pass: test1Pass,
    details: `Điểm R: ${scoresR5.R}/30`
  });

  // TEST 2: Nếu tất cả nhóm = 3 => R = I = A = S = E = C = 18
  const answersAll3: Record<string, number> = {};
  RAW_HOLLAND_QUESTIONS.forEach(q => { answersAll3[q.id] = 3; });
  const scoresAll3 = calculateHollandScoresFromAnswers(answersAll3);
  const test2Pass = (scoresAll3.R === 18 && scoresAll3.I === 18 && scoresAll3.A === 18 &&
                     scoresAll3.S === 18 && scoresAll3.E === 18 && scoresAll3.C === 18);
  results.push({
    name: 'TEST 2: Tất cả 36 câu chọn mức 3 => điểm mỗi nhóm đều bằng 18',
    pass: test2Pass,
    details: `R=${scoresAll3.R}, I=${scoresAll3.I}, A=${scoresAll3.A}, S=${scoresAll3.S}, E=${scoresAll3.E}, C=${scoresAll3.C}`
  });

  // TEST 6: Không trả kết quả khi thiếu answer
  const incompleteAnswers: Record<string, number> = { ...answersAll3 };
  delete incompleteAnswers[RAW_HOLLAND_QUESTIONS[0].id]; // thiếu 1 câu
  const validationTest6 = validateHollandCompleteness(incompleteAnswers);
  const test6Pass = !validationTest6.isComplete && validationTest6.missingQuestionIds.length === 1;
  results.push({
    name: 'TEST 6: Kiểm tra tính chưa hoàn tất khi thiếu câu trả lời',
    pass: test6Pass,
    details: `isComplete: ${validationTest6.isComplete}, còn thiếu: ${validationTest6.missingQuestionIds.length} câu`
  });

  // TEST 7: Tie handling hoạt động: R 25, I 23, A 20, S 20, E 18, C 15 => top: R, I, A, S
  const customTieScores: HollandScores = {
    R: 25,
    I: 23,
    A: 20,
    S: 20,
    E: 18,
    C: 15
  };
  const tieResult = determineTopInterestGroupsWithTieHandling(customTieScores);
  const test7Pass = tieResult.topGroups.length === 4 &&
                    tieResult.topGroups.includes('R') &&
                    tieResult.topGroups.includes('I') &&
                    tieResult.topGroups.includes('A') &&
                    tieResult.topGroups.includes('S');
  results.push({
    name: 'TEST 7: Tie handling chính xác khi vị trí 3 và 4 đồng điểm (20 điểm)',
    pass: test7Pass,
    details: `Top groups: ${tieResult.topGroups.join(', ')} (${tieResult.topGroups.length} nhóm)`
  });

  const allPassed = results.every(r => r.pass);
  return {
    pass: allPassed,
    testResults: results
  };
}
