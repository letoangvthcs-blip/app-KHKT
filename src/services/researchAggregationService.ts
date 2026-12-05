import { HollandCategory } from '../types';
import { 
  ResearchStudentRecord, 
  ResearchFilterState, 
  ResearchAggregations 
} from '../types/research';

/**
 * TÍNH TOÁN VÀ TỔNG HỢP SỐ LIỆU NGHIÊN CỨU HOÀN TOÀN MÔ TẢ (DESCRIPTIVE)
 * Tuyệt đối không sinh điểm career fit, không AI-rate hay xếp hạng học sinh.
 */

export function filterResearchStudents(
  students: ResearchStudentRecord[],
  filters?: ResearchFilterState
): ResearchStudentRecord[] {
  if (!filters) return students;

  return students.filter((student) => {
    // 1. Search Query
    if (filters.searchQuery && filters.searchQuery.trim()) {
      const q = filters.searchQuery.trim().toLowerCase();
      const codeMatch = student.studentCode.toLowerCase().includes(q);
      const missionMatch = (student.missions || []).some(m => 
        m.missionId.toLowerCase().includes(q) || 
        m.careerName.toLowerCase().includes(q) ||
        m.careerId.toLowerCase().includes(q)
      );
      const reflMatch = (student.reflections || []).some(r =>
        (r.before && r.before.toLowerCase().includes(q)) ||
        (r.after && r.after.toLowerCase().includes(q))
      );
      if (!codeMatch && !missionMatch && !reflMatch) return false;
    }

    // 2. Filter theo Holland Group
    if (filters.hollandGroup) {
      if (!student.holland || !student.holland.topInterestGroups.includes(filters.hollandGroup)) {
        return false;
      }
    }

    // 3. Filter theo Career ID
    if (filters.careerId) {
      const hasCareer = (student.missions || []).some(m => m.careerId === filters.careerId) ||
        (student.savedCareerIds || []).includes(filters.careerId) ||
        (student.reflections || []).some(r => r.careerId === filters.careerId);
      if (!hasCareer) return false;
    }

    // 4. Filter theo Mission ID
    if (filters.missionId) {
      const hasMission = (student.missions || []).some(m => m.missionId === filters.missionId) ||
        (student.reflections || []).some(r => r.missionId === filters.missionId);
      if (!hasMission) return false;
    }

    // 5. Filter theo Exploration Area ID
    if (filters.explorationAreaId) {
      const inSelected = (student.studentSelectedAreaIds || []).includes(filters.explorationAreaId);
      const inSuggested = (student.suggestedAreaIds || []).includes(filters.explorationAreaId);
      if (!inSelected && !inSuggested) return false;
    }

    // 6. Filter theo Mission Completed
    if (filters.missionCompleted && filters.missionCompleted !== 'all') {
      const completedCount = (student.missions || []).filter(m => m.completed).length;
      if (filters.missionCompleted === 'yes' && completedCount === 0) return false;
      if (filters.missionCompleted === 'no' && completedCount > 0) return false;
    }

    // 7. Filter theo Reflection Completeness
    if (filters.reflectionCompleteness && filters.reflectionCompleteness !== 'all') {
      const reflections = student.reflections || [];
      const hasPair = reflections.some(r => Boolean(r.before && r.after));
      const hasBeforeOnly = reflections.some(r => Boolean(r.before && !r.after));
      const hasAfterOnly = reflections.some(r => Boolean(!r.before && r.after));

      if (filters.reflectionCompleteness === 'pair' && !hasPair) return false;
      if (filters.reflectionCompleteness === 'before_only' && !hasBeforeOnly) return false;
      if (filters.reflectionCompleteness === 'after_only' && !hasAfterOnly) return false;
    }

    // 8. Filter theo Action Plan Status
    if (filters.actionPlanStatus && filters.actionPlanStatus !== 'all') {
      const hasPlan = student.actionPlan && student.actionPlan.created;
      if (filters.actionPlanStatus === 'created' && !hasPlan) return false;
      if (filters.actionPlanStatus === 'not_created' && hasPlan) return false;
      if (filters.actionPlanStatus === 'has_completed_action') {
        if (!hasPlan || (student.actionPlan?.completedActionCount || 0) <= 0) return false;
      }
    }

    // 9. Filter Date Range
    if (filters.startDate || filters.endDate) {
      const dateStr = student.createdAt || student.holland?.completedAt;
      if (dateStr) {
        const studentTime = new Date(dateStr).getTime();
        if (filters.startDate) {
          const startTime = new Date(filters.startDate).getTime();
          if (studentTime < startTime) return false;
        }
        if (filters.endDate) {
          const endTime = new Date(filters.endDate).getTime();
          if (studentTime > endTime) return false;
        }
      }
    }

    return true;
  });
}

/**
 * Tính số trung vị (Median) của mảng số
 */
function calculateMedian(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  const sorted = [...numbers].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 !== 0) {
    return sorted[mid];
  }
  return Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(1));
}

/**
 * TỔNG HỢP TOÀN BỘ CHỈ SỐ MÔ TẢ (Section VIII - XXXVII)
 */
export function aggregateResearchData(
  allStudents: ResearchStudentRecord[],
  filters?: ResearchFilterState
): ResearchAggregations {
  const students = filterResearchStudents(allStudents, filters);
  const totalStudents = students.length;

  // 1. KPI Hoàn thành Holland (Test 1)
  const hollandCompletedStudents = students.filter(s => Boolean(s.holland && s.holland.scores));
  const hollandCompletedCount = hollandCompletedStudents.length;
  const hollandCompletedRate = totalStudents > 0 ? Number((hollandCompletedCount / totalStudents).toFixed(3)) : 0;

  // 2. KPI Trải nghiệm Mission
  const missionStudents = students.filter(s => (s.missions || []).some(m => m.completed));
  const missionCompletedStudentCount = missionStudents.length;
  const missionCompletedStudentRate = totalStudents > 0 ? Number((missionCompletedStudentCount / totalStudents).toFixed(3)) : 0;
  
  const totalMissionsCompleted = students.reduce((acc, s) => {
    return acc + (s.missions || []).filter(m => m.completed).length;
  }, 0);

  // 3. KPI Cặp phản tư trước - sau (Test 4: Pair rate = Pairs / Total Completed Missions)
  let beforeAfterPairCount = 0;
  let totalBeforeCount = 0;
  let totalAfterCount = 0;

  students.forEach(s => {
    (s.reflections || []).forEach(r => {
      const hasBefore = Boolean(r.before && r.before.trim().length > 0);
      const hasAfter = Boolean(r.after && r.after.trim().length > 0);
      if (hasBefore) totalBeforeCount++;
      if (hasAfter) totalAfterCount++;
      if (hasBefore && hasAfter) beforeAfterPairCount++;
    });
  });

  const beforeAfterPairRate = totalMissionsCompleted > 0 
    ? Number((beforeAfterPairCount / totalMissionsCompleted).toFixed(3))
    : 0;

  // 4. KPI Kế hoạch hành động
  const actionPlanCreatedCount = students.filter(s => s.actionPlan && s.actionPlan.created).length;
  const actionPlanCreatedRate = totalStudents > 0 ? Number((actionPlanCreatedCount / totalStudents).toFixed(3)) : 0;

  // 5. Thống kê RIASEC (Section X, XI, XII - Test 2: Tie Handling, Test 3: Missing Holland Handling)
  const riasecFrequency: Record<HollandCategory, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const riasecScoresList: Record<HollandCategory, number[]> = { R: [], I: [], A: [], S: [], E: [], C: [] };
  let broadInterestCount = 0;

  hollandCompletedStudents.forEach(s => {
    if (s.holland) {
      // Đếm tần suất xuất hiện trong top groups (kể cả tie > 3 nhóm)
      s.holland.topInterestGroups.forEach(g => {
        if (g in riasecFrequency) {
          riasecFrequency[g]++;
        }
      });

      // Thu thập raw scores (6-30)
      const sc = s.holland.scores;
      const categories: HollandCategory[] = ['R', 'I', 'A', 'S', 'E', 'C'];
      categories.forEach(cat => {
        const val = sc[cat];
        if (typeof val === 'number' && !isNaN(val)) {
          riasecScoresList[cat].push(val);
        }
      });

      // Broad interest check (Section XIII)
      if (s.holland.broadInterest) {
        broadInterestCount++;
      }
    }
  });

  const broadInterestRate = hollandCompletedCount > 0 
    ? Number((broadInterestCount / hollandCompletedCount).toFixed(3))
    : 0;

  const riasecMeanScores: Record<HollandCategory, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const riasecMedianScores: Record<HollandCategory, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  (['R', 'I', 'A', 'S', 'E', 'C'] as HollandCategory[]).forEach(cat => {
    const list = riasecScoresList[cat];
    if (list.length > 0) {
      const sum = list.reduce((a, b) => a + b, 0);
      riasecMeanScores[cat] = Number((sum / list.length).toFixed(1));
      riasecMedianScores[cat] = calculateMedian(list);
    }
  });

  // 6. Thống kê Lĩnh vực tự chọn vs Hệ thống gợi ý (Section XIV, XV, XVI)
  const studentSelectedAreasCount: Record<string, number> = {};
  const systemSuggestedAreasCount: Record<string, number> = {};

  students.forEach(s => {
    (s.studentSelectedAreaIds || []).forEach(areaId => {
      studentSelectedAreasCount[areaId] = (studentSelectedAreasCount[areaId] || 0) + 1;
    });
    (s.suggestedAreaIds || []).forEach(areaId => {
      systemSuggestedAreasCount[areaId] = (systemSuggestedAreasCount[areaId] || 0) + 1;
    });
  });

  // 7. Thống kê Nghề được lưu nhiều (Section XVII)
  const savedCareersCount: Record<string, number> = {};
  students.forEach(s => {
    (s.savedCareerIds || []).forEach(careerId => {
      savedCareersCount[careerId] = (savedCareersCount[careerId] || 0) + 1;
    });
  });

  // 8. Thống kê Career Missions & Mức hứng thú tự báo cáo 1-5 (Section XVIII, XX, XXI - Test 5)
  const careerMissionCompletions: Record<string, number> = {};
  const interestDistribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalInterestSum = 0;
  let totalInterestEntries = 0;

  const careerInterestBreakdown: Record<string, { distribution: Record<number, number>; mean: number | null }> = {};
  const wantToExploreMoreBreakdown: Record<string, { exploreMore: number; unsure: number; exploreOthers: number }> = {};
  const careerReflectionBreakdown: Record<string, { before: number; after: number; pairs: number }> = {};

  students.forEach(s => {
    (s.missions || []).forEach(m => {
      if (m.completed) {
        careerMissionCompletions[m.careerId] = (careerMissionCompletions[m.careerId] || 0) + 1;

        if (!careerInterestBreakdown[m.careerId]) {
          careerInterestBreakdown[m.careerId] = {
            distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
            mean: null
          };
        }

        if (m.selfReportedInterest && m.selfReportedInterest >= 1 && m.selfReportedInterest <= 5) {
          const val = Math.round(m.selfReportedInterest);
          interestDistribution[val] = (interestDistribution[val] || 0) + 1;
          careerInterestBreakdown[m.careerId].distribution[val] = (careerInterestBreakdown[m.careerId].distribution[val] || 0) + 1;
          totalInterestSum += val;
          totalInterestEntries++;
        }
      }
    });

    // Preferences / Want to explore more (Section XXII)
    (s.careerPreferences || []).forEach(pref => {
      if (!wantToExploreMoreBreakdown[pref.careerId]) {
        wantToExploreMoreBreakdown[pref.careerId] = { exploreMore: 0, unsure: 0, exploreOthers: 0 };
      }
      if (pref.response === 'explore_more') wantToExploreMoreBreakdown[pref.careerId].exploreMore++;
      else if (pref.response === 'unsure') wantToExploreMoreBreakdown[pref.careerId].unsure++;
      else if (pref.response === 'explore_others_first') wantToExploreMoreBreakdown[pref.careerId].exploreOthers++;
    });

    // Reflections breakdown by career (Section XXIV)
    (s.reflections || []).forEach(r => {
      if (!careerReflectionBreakdown[r.careerId]) {
        careerReflectionBreakdown[r.careerId] = { before: 0, after: 0, pairs: 0 };
      }
      const hasB = Boolean(r.before && r.before.trim().length > 0);
      const hasA = Boolean(r.after && r.after.trim().length > 0);
      if (hasB) careerReflectionBreakdown[r.careerId].before++;
      if (hasA) careerReflectionBreakdown[r.careerId].after++;
      if (hasB && hasA) careerReflectionBreakdown[r.careerId].pairs++;
    });
  });

  // Tính mean self-reported interest cho từng career
  Object.keys(careerInterestBreakdown).forEach(cId => {
    const dist = careerInterestBreakdown[cId].distribution;
    let sum = 0;
    let count = 0;
    [1, 2, 3, 4, 5].forEach(k => {
      sum += k * dist[k];
      count += dist[k];
    });
    careerInterestBreakdown[cId].mean = count > 0 ? Number((sum / count).toFixed(1)) : null;
  });

  const avgSelfReportedInterest = totalInterestEntries > 0 
    ? Number((totalInterestSum / totalInterestEntries).toFixed(1))
    : null;

  // 9. Bước khám phá tiếp theo sau phản tư (Section XXXIII)
  const postReflectionDecisionsBreakdown: Record<string, number> = {
    explore_same_career: 0,
    explore_same_area_diff_career: 0,
    explore_different_area: 0,
    view_profile: 0,
    undecided: 0
  };

  students.forEach(s => {
    (s.postReflectionDecisions || []).forEach(dec => {
      const key = dec.decision || 'undecided';
      postReflectionDecisionsBreakdown[key] = (postReflectionDecisionsBreakdown[key] || 0) + 1;
    });
  });

  // 10. Kế hoạch hành động (Section XXXV, XXXVI)
  const actionTypesCount: Record<string, number> = {};
  let totalCompletedActions = 0;
  let totalPlannedActions = 0;

  students.forEach(s => {
    if (s.actionPlan && s.actionPlan.created) {
      (s.actionPlan.actionTypes || []).forEach(type => {
        actionTypesCount[type] = (actionTypesCount[type] || 0) + 1;
      });
      totalCompletedActions += s.actionPlan.completedActionCount || 0;
      totalPlannedActions += s.actionPlan.totalActionCount || 0;
    }
  });

  return {
    totalStudents,
    hollandCompletedCount,
    hollandCompletedRate,
    missionCompletedStudentCount,
    missionCompletedStudentRate,
    totalMissionsCompleted,
    beforeAfterPairCount,
    beforeAfterPairRate,
    actionPlanCreatedCount,
    actionPlanCreatedRate,

    riasecFrequency,
    riasecMeanScores,
    riasecMedianScores,
    broadInterestCount,
    broadInterestRate,

    studentSelectedAreasCount,
    systemSuggestedAreasCount,

    savedCareersCount,

    careerMissionCompletions,
    interestDistribution,
    avgSelfReportedInterest,
    careerInterestBreakdown,
    wantToExploreMoreBreakdown,

    totalBeforeCount,
    totalAfterCount,
    careerReflectionBreakdown,

    postReflectionDecisionsBreakdown,

    actionTypesCount,
    totalCompletedActions,
    totalPlannedActions
  };
}
