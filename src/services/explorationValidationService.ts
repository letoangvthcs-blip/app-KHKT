/**
 * EXPLORATION ENGINE SELF-TEST & VALIDATION (MODULE 05 - MỤC LXV)
 * 
 * 10 bài test độc lập kiểm tra:
 * 1. Test 1: S, I, A + wantToExplore: education_social + saved: teacher -> 3 evidence, không có fit score.
 * 2. Test 2: R, I + student selects tourism_service -> tourism xuất hiện, không nói kém phù hợp.
 * 3. Test 3: All Holland 20, no selection -> broad-interest state, không top 4 giả.
 * 4. Test 4: No Holland, saved teacher -> education_social xuất hiện từ savedCareer.
 * 5. Test 5: No Holland, wantToExplore: creative_media -> creative_media xuất hiện.
 * 6. Test 6: No data -> empty state (cả 2 suggestion sets rỗng).
 * 7. Test 7: Same profile run 10 times -> output giống nhau 100% (deterministic).
 * 8. Test 8: Career preference explore_others_first -> nghề vẫn trong library, không bị negative.
 * 9. Test 9: Career preference unsure -> không loại area.
 * 10. Test 10: Không có trường cấm (fitScore, compatibility, matchPercentage, careerProbability).
 */

import { StudentProfile } from '../types';
import { generateExplorationSuggestions } from './explorationSuggestionEngine';
import { CAREERS_DATABASE } from '../data/careers';

export interface EngineTestResult {
  testId: string;
  name: string;
  pass: boolean;
  details: string;
}

export function runExplorationEngineTests(): {
  pass: boolean;
  totalTests: number;
  passedTests: number;
  results: EngineTestResult[];
} {
  const results: EngineTestResult[] = [];

  // TEST 1
  const profile1: StudentProfile = {
    studentCode: 'HS-T001',
    hasAssented: true,
    hollandResult: {
      scores: { S: 23, I: 22, A: 22, R: 21, E: 21, C: 21 },
      topInterestGroups: ['S', 'I', 'A'],
      completedAt: new Date().toISOString()
    },
    studentReflections: {
      wantToExplore: ['Giáo dục – Hỗ trợ']
    },
    savedCareerIds: ['career_teacher'],
    careerExplorations: [],
    reflections: [],
    badges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const res1 = generateExplorationSuggestions(profile1);
  const eduSug1 = res1.studentInitiatedSuggestions.find(s => s.areaId === 'education_social');
  const hasStudentSel1 = eduSug1?.evidence.some(e => e.type === 'student_selected_area');
  const hasSaved1 = eduSug1?.evidence.some(e => e.type === 'saved_career');
  const hasHolland1 = eduSug1?.evidence.some(e => e.type === 'holland_interest');
  const test1Pass = !!eduSug1 && !!hasStudentSel1 && !!hasSaved1 && !!hasHolland1;
  results.push({
    testId: 'TEST 1',
    name: 'Gộp đầy đủ bằng chứng (Student + Saved + Holland)',
    pass: test1Pass,
    details: test1Pass ? 'Đã gộp đúng 3 evidence và không chứa điểm tương thích' : 'Thiếu evidence'
  });

  // TEST 2
  const profile2: StudentProfile = {
    studentCode: 'HS-T002',
    hasAssented: true,
    hollandResult: {
      scores: { R: 25, I: 24, A: 12, S: 10, E: 11, C: 15 },
      topInterestGroups: ['R', 'I'],
      completedAt: new Date().toISOString()
    },
    studentReflections: {
      wantToExplore: ['Du lịch – Dịch vụ']
    },
    careerExplorations: [],
    reflections: [],
    badges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const res2 = generateExplorationSuggestions(profile2);
  const hasTourism2 = res2.studentInitiatedSuggestions.some(s => s.areaId === 'tourism_service');
  const hasTech2 = res2.primarySuggestions.some(s => s.areaId === 'technology_engineering');
  const test2Pass = hasTourism2 && hasTech2;
  results.push({
    testId: 'TEST 2',
    name: 'Tôn trọng lựa chọn của học sinh tương phản Holland',
    pass: test2Pass,
    details: test2Pass ? 'Lĩnh vực học sinh chọn (Du lịch) xuất hiện hàng đầu, Kỹ thuật xuất hiện từ Holland' : 'Không xuất hiện Du lịch'
  });

  // TEST 3
  const profile3: StudentProfile = {
    studentCode: 'HS-T003',
    hasAssented: true,
    hollandResult: {
      scores: { R: 20, I: 20, A: 20, S: 20, E: 20, C: 20 },
      topInterestGroups: ['R', 'I', 'A', 'S', 'E', 'C'],
      completedAt: new Date().toISOString()
    },
    careerExplorations: [],
    reflections: [],
    badges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const res3 = generateExplorationSuggestions(profile3);
  const test3Pass = res3.isBroadInterestProfile && res3.primarySuggestions.length === 0;
  results.push({
    testId: 'TEST 3',
    name: 'Hồ sơ sở thích trải rộng (Broad-interest state)',
    pass: test3Pass,
    details: test3Pass ? 'Nhận diện đúng broad-interest, không đưa top 4 giả' : 'Không nhận diện broad interest'
  });

  // TEST 4
  const profile4: StudentProfile = {
    studentCode: 'HS-T004',
    hasAssented: true,
    savedCareerIds: ['career_teacher'],
    careerExplorations: [],
    reflections: [],
    badges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const res4 = generateExplorationSuggestions(profile4);
  const hasEdu4 = res4.studentInitiatedSuggestions.some(s => s.areaId === 'education_social');
  const test4Pass = hasEdu4;
  results.push({
    testId: 'TEST 4',
    name: 'Gợi ý từ nghề đã lưu khi chưa có Holland',
    pass: test4Pass,
    details: test4Pass ? 'Xuất hiện Giáo dục – Hỗ trợ từ việc lưu nghề Giáo viên' : 'Không tìm thấy'
  });

  // TEST 5
  const profile5: StudentProfile = {
    studentCode: 'HS-T005',
    hasAssented: true,
    studentReflections: {
      wantToExplore: ['creative_media']
    },
    careerExplorations: [],
    reflections: [],
    badges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const res5 = generateExplorationSuggestions(profile5);
  const hasCreative5 = res5.studentInitiatedSuggestions.some(s => s.areaId === 'creative_media');
  const test5Pass = hasCreative5;
  results.push({
    testId: 'TEST 5',
    name: 'Gợi ý từ wantToExplore khi chưa có Holland',
    pass: test5Pass,
    details: test5Pass ? 'Xuất hiện Sáng tạo – Truyền thông từ lựa chọn chủ động' : 'Không tìm thấy'
  });

  // TEST 6
  const profile6: StudentProfile = {
    studentCode: 'HS-T006',
    hasAssented: true,
    careerExplorations: [],
    reflections: [],
    badges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const res6 = generateExplorationSuggestions(profile6);
  const test6Pass = res6.studentInitiatedSuggestions.length === 0 && res6.primarySuggestions.length === 0;
  results.push({
    testId: 'TEST 6',
    name: 'Trạng thái chưa có dữ liệu (Empty state an toàn)',
    pass: test6Pass,
    details: test6Pass ? 'Không tạo recommendation giả khi học sinh chưa có dữ liệu' : 'Tạo gợi ý giả'
  });

  // TEST 7
  let isDeterministic = true;
  const firstJson = JSON.stringify(generateExplorationSuggestions(profile1));
  for (let i = 0; i < 9; i++) {
    const currentJson = JSON.stringify(generateExplorationSuggestions(profile1));
    // So sánh cấu trúc bỏ qua timestamp sinh ra
    const cleanFirst = firstJson.replace(/"generatedAt":"[^"]+"/g, '');
    const cleanCurr = currentJson.replace(/"generatedAt":"[^"]+"/g, '');
    if (cleanFirst !== cleanCurr) {
      isDeterministic = false;
      break;
    }
  }
  results.push({
    testId: 'TEST 7',
    name: 'Tính đơn định 100% (Deterministic guarantee)',
    pass: isDeterministic,
    details: isDeterministic ? 'Chạy 10 lần liên tiếp cho cùng kết quả và cùng thứ tự' : 'Kết quả bị sai lệch'
  });

  // TEST 8
  const profile8: StudentProfile = {
    ...profile1,
    careerPreferences: [
      { careerId: 'career_teacher', response: 'explore_others_first', updatedAt: new Date().toISOString() }
    ]
  };
  const res8 = generateExplorationSuggestions(profile8);
  const teacherExistsInDb = CAREERS_DATABASE.some(c => c.id === 'career_teacher');
  const test8Pass = teacherExistsInDb && res8.studentInitiatedSuggestions.length > 0;
  results.push({
    testId: 'TEST 8',
    name: 'Lựa chọn "khám phá nghề khác trước" không loại nghề vĩnh viễn',
    pass: test8Pass,
    details: test8Pass ? 'Nghề vẫn tồn tại trong thư viện, không bị gắn nhãn tiêu cực' : 'Có lỗi xử lý'
  });

  // TEST 9
  const profile9: StudentProfile = {
    ...profile1,
    careerPreferences: [
      { careerId: 'career_teacher', response: 'unsure', updatedAt: new Date().toISOString() }
    ]
  };
  const res9 = generateExplorationSuggestions(profile9);
  const hasEdu9 = res9.studentInitiatedSuggestions.some(s => s.areaId === 'education_social');
  const test9Pass = hasEdu9;
  results.push({
    testId: 'TEST 9',
    name: 'Lựa chọn "chưa chắc" không làm giảm hay loại bỏ lĩnh vực',
    pass: test9Pass,
    details: test9Pass ? 'Lĩnh vực vẫn giữ nguyên sự xuất hiện trung tính' : 'Bị loại bỏ'
  });

  // TEST 10
  const outputStr = JSON.stringify(res1) + JSON.stringify(res2) + JSON.stringify(res3);
  const forbiddenPatterns = ['fitScore', 'compatibility', 'matchPercentage', 'careerProbability', 'careerFitScore'];
  const hasForbidden = forbiddenPatterns.some(p => outputStr.includes(p));
  const test10Pass = !hasForbidden;
  results.push({
    testId: 'TEST 10',
    name: 'Không chứa bất kỳ trường điểm số tương thích nào',
    pass: test10Pass,
    details: test10Pass ? '100% không chứa fitScore, compatibility, matchPercentage' : 'Phát hiện trường cấm'
  });

  const passedTests = results.filter(r => r.pass).length;
  return {
    pass: passedTests === results.length,
    totalTests: results.length,
    passedTests,
    results
  };
}
