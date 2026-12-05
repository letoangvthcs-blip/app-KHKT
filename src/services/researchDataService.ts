import { StudentProfile, HollandCategory } from '../types';
import { 
  ResearchStudentRecord, 
  ResearchDataset, 
  ResearchMissionRecord, 
  ResearchMissionReflection,
  QualitativeCode 
} from '../types/research';
import { getAllProfilesForResearch } from './storageService';

const STORAGE_KEY_DEMO_MODE = 'career_explorer_research_demo_mode_active';
const STORAGE_KEY_IMPORTED_DATASET = 'career_explorer_research_imported_dataset';
const STORAGE_KEY_QUALITATIVE_CODES = 'career_explorer_research_qualitative_codes';

/**
 * Chuyển đổi StudentProfile ẩn danh sang ResearchStudentRecord
 * Đảm bảo chỉ đọc và chuẩn hóa dữ liệu, KHÔNG ghi đè profile gốc.
 */
export function profileToResearchRecord(profile: StudentProfile): ResearchStudentRecord {
  // Holland data
  let holland: ResearchStudentRecord['holland'] = undefined;
  if (profile.hollandResult) {
    const scores = profile.hollandResult.scores;
    const vals = [scores.R, scores.I, scores.A, scores.S, scores.E, scores.C];
    const maxScore = Math.max(...vals);
    const minScore = Math.min(...vals);
    const broadInterest = (maxScore - minScore) <= 3;

    holland = {
      scores,
      topInterestGroups: profile.hollandResult.topInterestGroups || [],
      broadInterest,
      completedAt: profile.hollandResult.completedAt || profile.hollandCompletedAt
    };
  }

  // Student selected exploration areas (Chỉ lấy lựa chọn chủ động của học sinh)
  const studentSelectedAreaIds = profile.studentReflections?.wantToExplore || [];

  // Suggested exploration areas (Lấy gợi ý từ explorationProfile)
  const suggestedAreaIds = profile.explorationProfile?.suggestedExplorationAreas?.map(a => a.id) || [];

  // Saved careers
  const savedCareerIds = profile.savedCareerIds || [];

  // Career preferences
  const careerPreferences = profile.careerPreferences || [];

  // Missions
  const missions: ResearchMissionRecord[] = (profile.careerExplorations || []).map(exp => ({
    missionId: exp.missionId,
    careerId: exp.careerId,
    careerName: exp.careerName,
    completed: true,
    selfReportedInterest: exp.selfReportedInterest,
    wantToExploreMore: exp.wantToExploreMore,
    completedAt: exp.completedAt,
    timeSpentSeconds: exp.timeSpentSeconds
  }));

  // Reflections
  const reflections: ResearchMissionReflection[] = (profile.reflections || []).map((r, idx) => {
    // Tìm thông tin exploration tương ứng để lấy mức hứng thú tự báo cáo
    const exp = profile.careerExplorations?.find(e => e.missionId === r.missionId);
    return {
      id: `refl_${profile.studentCode}_${r.missionId}_${idx}`,
      studentCode: profile.studentCode,
      missionId: r.missionId,
      careerId: r.careerId,
      careerName: exp?.careerName,
      before: r.before,
      after: r.after,
      surprisingThing: (profile.selfInsights?.whatSurprisedMe || [])[0],
      stillWondering: (profile.selfInsights?.whatRemainsUncertain || [])[0],
      selfReportedInterest: exp?.selfReportedInterest,
      wantToExploreMore: exp?.wantToExploreMore,
      submittedAt: r.submittedAt
    };
  });

  // Post reflection decisions
  const postReflectionDecisions = profile.postReflectionDecisions || [];

  // Action plan
  let actionPlan: ResearchStudentRecord['actionPlan'] = undefined;
  if (profile.actionPlan && profile.actionPlan.goals && profile.actionPlan.goals.length > 0) {
    const goals = profile.actionPlan.goals;
    const completedCount = goals.filter(g => g.isCompleted).length;
    actionPlan = {
      created: true,
      actionTypes: goals.map(g => g.category),
      completedActionCount: completedCount,
      totalActionCount: goals.length,
      status: completedCount === goals.length ? 'completed' : completedCount > 0 ? 'in_progress' : 'not_started'
    };
  } else {
    actionPlan = {
      created: false,
      actionTypes: [],
      completedActionCount: 0,
      totalActionCount: 0,
      status: 'not_started'
    };
  }

  return {
    studentCode: profile.studentCode,
    holland,
    studentSelectedAreaIds,
    suggestedAreaIds,
    savedCareerIds,
    careerPreferences,
    missions,
    reflections,
    postReflectionDecisions,
    actionPlan,
    createdAt: profile.createdAt,
    updatedAt: profile.updatedAt
  };
}

/**
 * Kiểm tra trạng thái Chế độ Demo
 */
export function isDemoModeActive(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_DEMO_MODE) === 'true';
  } catch {
    return false;
  }
}

/**
 * Bật/tắt Chế độ Demo
 */
export function setDemoModeActive(active: boolean): void {
  try {
    if (active) {
      localStorage.setItem(STORAGE_KEY_DEMO_MODE, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEY_DEMO_MODE);
    }
  } catch (e) {
    console.error('Không thể cập nhật trạng thái Demo Mode:', e);
  }
}

/**
 * Lấy danh sách hồ sơ nghiên cứu từ nguồn hiện tại (Local / Demo / Imported)
 */
export function getResearchDataset(): ResearchDataset {
  const isDemo = isDemoModeActive();
  const now = new Date().toISOString();

  if (isDemo) {
    return {
      students: generateDeterministicDemoData(),
      generatedAt: now,
      version: '1.0-demo',
      sourceType: 'demo'
    };
  }

  // Kiểm tra nếu có imported dataset
  try {
    const importedRaw = localStorage.getItem(STORAGE_KEY_IMPORTED_DATASET);
    if (importedRaw) {
      const parsed = JSON.parse(importedRaw) as ResearchDataset;
      if (parsed && Array.isArray(parsed.students)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Lỗi khi đọc imported research dataset:', e);
  }

  // Đọc từ storage abstraction của hệ thống
  const rawProfiles = getAllProfilesForResearch();
  const students = rawProfiles.map(p => profileToResearchRecord(p));

  return {
    students,
    generatedAt: now,
    version: '1.0-local',
    sourceType: 'local'
  };
}

/**
 * Lưu bộ dữ liệu nhập ngoài (JSON import)
 */
export function saveImportedDataset(students: ResearchStudentRecord[]): boolean {
  try {
    const dataset: ResearchDataset = {
      students,
      generatedAt: new Date().toISOString(),
      version: '1.0-imported',
      sourceType: 'imported'
    };
    localStorage.setItem(STORAGE_KEY_IMPORTED_DATASET, JSON.stringify(dataset));
    return true;
  } catch (e) {
    console.error('Không thể lưu imported dataset:', e);
    return false;
  }
}

/**
 * Xóa bộ dữ liệu nhập ngoài, quay về local storage
 */
export function clearImportedDataset(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_IMPORTED_DATASET);
  } catch (e) {
    console.error('Không thể xóa imported dataset:', e);
  }
}

/**
 * QUẢN LÝ MÃ HÓA ĐỊNH TÍNH THỦ CÔNG (QUALITATIVE CODES)
 */
export function getQualitativeCodes(): QualitativeCode[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_QUALITATIVE_CODES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveQualitativeCode(code: QualitativeCode): void {
  try {
    const current = getQualitativeCodes();
    const existingIndex = current.findIndex(c => c.reflectionId === code.reflectionId);
    let updated: QualitativeCode[];
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = code;
    } else {
      updated = [code, ...current];
    }
    localStorage.setItem(STORAGE_KEY_QUALITATIVE_CODES, JSON.stringify(updated));
  } catch (e) {
    console.error('Không thể lưu mã định tính:', e);
  }
}

export function deleteQualitativeCode(reflectionId: string): void {
  try {
    const current = getQualitativeCodes();
    const filtered = current.filter(c => c.reflectionId !== reflectionId);
    localStorage.setItem(STORAGE_KEY_QUALITATIVE_CODES, JSON.stringify(filtered));
  } catch (e) {
    console.error('Không thể xóa mã định tính:', e);
  }
}

/**
 * TẠO BỘ DỮ LIỆU MẪU ĐỘC LẬP & CỐ ĐỊNH (DETERMINISTIC DEMO DATASET)
 * Dùng phục vụ nghiên cứu thử nghiệm, đánh giá trực quan và kiểm thử.
 * Tất cả dữ liệu đều ẩn danh chuẩn HS-XXXX, không chứa dữ liệu thực.
 */
export function generateDeterministicDemoData(): ResearchStudentRecord[] {
  return [
    {
      studentCode: 'HS-A24B',
      holland: {
        scores: { R: 24, I: 22, A: 14, S: 18, E: 12, C: 20 },
        topInterestGroups: ['R', 'I', 'C'],
        broadInterest: false,
        completedAt: '2026-09-10T08:30:00Z'
      },
      studentSelectedAreaIds: ['technology_engineering'],
      suggestedAreaIds: ['technology_engineering', 'science_research'],
      savedCareerIds: ['career_it_technician', 'career_swe'],
      missions: [
        {
          missionId: 'mission_it_technician',
          careerId: 'career_it_technician',
          careerName: 'Kỹ thuật viên công nghệ thông tin',
          completed: true,
          selfReportedInterest: 5,
          wantToExploreMore: true,
          completedAt: '2026-09-12T09:15:00Z',
          timeSpentSeconds: 420
        }
      ],
      reflections: [
        {
          id: 'refl_demo_1',
          studentCode: 'HS-A24B',
          missionId: 'mission_it_technician',
          careerId: 'career_it_technician',
          careerName: 'Kỹ thuật viên công nghệ thông tin',
          before: 'Trước đây em nghĩ làm IT chỉ là ngồi sửa máy tính đơn giản hoặc cài lại Win.',
          after: 'Sau khi trải nghiệm, em hiểu thêm rằng kỹ thuật viên cần tư duy khoanh vùng sự cố mạng có hệ thống và biết lắng nghe, kiên nhẫn hỗ trợ người dùng.',
          surprisingThing: 'Hóa ra kỹ năng giao tiếp cũng rất quan trọng với người làm công nghệ.',
          stillWondering: 'Em muốn biết thêm về cách bảo vệ an toàn mạng học đường khỏi virus.',
          selfReportedInterest: 5,
          wantToExploreMore: true,
          submittedAt: '2026-09-12T09:20:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_it_technician',
          careerId: 'career_it_technician',
          decision: 'explore_same_career',
          decidedAt: '2026-09-12T09:22:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['mission', 'research'],
        completedActionCount: 1,
        totalActionCount: 2,
        status: 'in_progress'
      }
    },
    {
      studentCode: 'HS-B79K',
      holland: {
        scores: { R: 12, I: 16, A: 26, S: 25, E: 20, C: 15 },
        topInterestGroups: ['A', 'S'],
        broadInterest: false,
        completedAt: '2026-09-11T10:00:00Z'
      },
      studentSelectedAreaIds: ['education_social', 'tourism_service'],
      suggestedAreaIds: ['education_social', 'creative_media'],
      savedCareerIds: ['career_teacher', 'career_tour_guide'],
      missions: [
        {
          missionId: 'mission_teacher',
          careerId: 'career_teacher',
          careerName: 'Giáo viên',
          completed: true,
          selfReportedInterest: 4,
          wantToExploreMore: true,
          completedAt: '2026-09-13T14:30:00Z',
          timeSpentSeconds: 380
        }
      ],
      reflections: [
        {
          id: 'refl_demo_2',
          studentCode: 'HS-B79K',
          missionId: 'mission_teacher',
          careerId: 'career_teacher',
          careerName: 'Giáo viên',
          before: 'Em nghĩ giáo viên chủ yếu đứng giảng bài theo sách giáo khoa và chấm bài tập.',
          after: 'Em nhận ra giáo viên phải thiết kế hoạt động nhóm sinh động, quan sát tâm lý từng bạn và xử lý tình huống bất ngờ trong lớp học.',
          surprisingThing: 'Sự kiên nhẫn khi lắng nghe học sinh còn quan trọng hơn việc nói nhiều.',
          stillWondering: 'Làm thế nào để thu hút các bạn rụt rè tham gia phát biểu?',
          selfReportedInterest: 4,
          wantToExploreMore: true,
          submittedAt: '2026-09-13T14:35:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_teacher',
          careerId: 'career_teacher',
          decision: 'explore_same_area_diff_career',
          decidedAt: '2026-09-13T14:40:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['interview', 'subject'],
        completedActionCount: 2,
        totalActionCount: 2,
        status: 'completed'
      }
    },
    {
      studentCode: 'HS-C33M',
      holland: {
        scores: { R: 25, I: 20, A: 12, S: 16, E: 15, C: 21 },
        topInterestGroups: ['R', 'C', 'I'],
        broadInterest: false,
        completedAt: '2026-09-12T11:10:00Z'
      },
      studentSelectedAreaIds: ['agriculture_environment'],
      suggestedAreaIds: ['agriculture_environment', 'technology_engineering'],
      savedCareerIds: ['career_crop_technician'],
      missions: [
        {
          missionId: 'mission_crop_technician',
          careerId: 'career_crop_technician',
          careerName: 'Kỹ thuật viên trồng trọt',
          completed: true,
          selfReportedInterest: 4,
          wantToExploreMore: true,
          completedAt: '2026-09-14T08:45:00Z',
          timeSpentSeconds: 500
        }
      ],
      reflections: [
        {
          id: 'refl_demo_3',
          studentCode: 'HS-C33M',
          missionId: 'mission_crop_technician',
          careerId: 'career_crop_technician',
          careerName: 'Kỹ thuật viên trồng trọt',
          before: 'Em nghĩ trồng trọt chỉ là cuốc đất, gieo hạt và tưới nước vất vả ngoài trời.',
          after: 'Em thấy nghề nông hiện đại áp dụng nhiều công nghệ đo độ ẩm, hệ thống tưới nhỏ giọt tự động và kiểm tra sâu bệnh qua số liệu cụ thể.',
          surprisingThing: 'Trồng trọt thời nay có cả máy cảm biến và công nghệ sinh học.',
          stillWondering: 'Em muốn tìm hiểu xem địa phương mình có mô hình nông nghiệp công nghệ cao nào không.',
          selfReportedInterest: 4,
          wantToExploreMore: true,
          submittedAt: '2026-09-14T08:50:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_crop_technician',
          careerId: 'career_crop_technician',
          decision: 'explore_different_area',
          decidedAt: '2026-09-14T08:52:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['research', 'video'],
        completedActionCount: 0,
        totalActionCount: 2,
        status: 'not_started'
      }
    },
    {
      studentCode: 'HS-D58P',
      holland: {
        scores: { R: 14, I: 22, A: 15, S: 26, E: 16, C: 19 },
        topInterestGroups: ['S', 'I'],
        broadInterest: false,
        completedAt: '2026-09-14T15:20:00Z'
      },
      studentSelectedAreaIds: ['health_community'],
      suggestedAreaIds: ['health_community', 'education_social'],
      savedCareerIds: ['career_community_health_worker'],
      missions: [
        {
          missionId: 'mission_community_health_worker',
          careerId: 'career_community_health_worker',
          careerName: 'Nhân viên y tế cơ sở',
          completed: true,
          selfReportedInterest: 5,
          wantToExploreMore: true,
          completedAt: '2026-09-15T10:15:00Z',
          timeSpentSeconds: 460
        }
      ],
      reflections: [
        {
          id: 'refl_demo_4',
          studentCode: 'HS-D58P',
          missionId: 'mission_community_health_worker',
          careerId: 'career_community_health_worker',
          careerName: 'Nhân viên y tế cơ sở',
          before: 'Em nghĩ nhân viên y tế chủ yếu tiêm thuốc và phát thuốc cho người bệnh.',
          after: 'Em hiểu rằng phòng ngừa và truyền thông nâng cao ý thức giữ gìn vệ sinh cho cả cộng đồng quan trọng không kém gì việc chữa bệnh.',
          surprisingThing: 'Khâu trấn an tâm lý người bệnh khi sơ cứu rất cần sự bình tĩnh và đồng cảm.',
          stillWondering: 'Muốn làm y tế xã thì học ngành gì sau lớp 9 hoặc lớp 12?',
          selfReportedInterest: 5,
          wantToExploreMore: true,
          submittedAt: '2026-09-15T10:20:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_community_health_worker',
          careerId: 'career_community_health_worker',
          decision: 'view_profile',
          decidedAt: '2026-09-15T10:22:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['interview', 'research'],
        completedActionCount: 1,
        totalActionCount: 3,
        status: 'in_progress'
      }
    },
    {
      studentCode: 'HS-E91T',
      holland: {
        scores: { R: 15, I: 14, A: 24, S: 22, E: 24, C: 13 },
        topInterestGroups: ['A', 'E', 'S'], // Tie giữa A và E
        broadInterest: false,
        completedAt: '2026-09-15T09:00:00Z'
      },
      studentSelectedAreaIds: ['tourism_service', 'creative_media'],
      suggestedAreaIds: ['tourism_service', 'business_management'],
      savedCareerIds: ['career_tour_guide'],
      missions: [
        {
          missionId: 'mission_tour_guide',
          careerId: 'career_tour_guide',
          careerName: 'Hướng dẫn viên du lịch',
          completed: true,
          selfReportedInterest: 3,
          wantToExploreMore: false,
          completedAt: '2026-09-16T11:00:00Z',
          timeSpentSeconds: 390
        }
      ],
      reflections: [
        {
          id: 'refl_demo_5',
          studentCode: 'HS-E91T',
          missionId: 'mission_tour_guide',
          careerId: 'career_tour_guide',
          careerName: 'Hướng dẫn viên du lịch',
          before: 'Em nghĩ làm du lịch rất vui vì được đi chơi nhiều nơi miễn phí.',
          after: 'Em thấy hướng dẫn viên phải chịu trách nhiệm rất lớn về an toàn đoàn, quản lý thời gian và xử lý thời tiết xấu.',
          surprisingThing: 'Đi nhiều nơi nhưng phải chăm lo cho từng thành viên trong đoàn suốt chuyến đi.',
          stillWondering: 'Em thấy nghề này có phần vất vả hơn em tưởng, có lẽ em hợp với thiết kế đồ họa hơn.',
          selfReportedInterest: 3,
          wantToExploreMore: false,
          submittedAt: '2026-09-16T11:05:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_tour_guide',
          careerId: 'career_tour_guide',
          decision: 'explore_different_area',
          decidedAt: '2026-09-16T11:10:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['research'],
        completedActionCount: 1,
        totalActionCount: 1,
        status: 'completed'
      }
    },
    {
      studentCode: 'HS-F12V',
      holland: {
        scores: { R: 18, I: 19, A: 17, S: 19, E: 18, C: 17 }, // Max - Min = 19 - 17 = 2 <= 3 => Broad interest!
        topInterestGroups: ['I', 'S', 'R', 'E'], // Tie nhiều nhóm
        broadInterest: true,
        completedAt: '2026-09-16T14:00:00Z'
      },
      studentSelectedAreaIds: ['science_research', 'technology_engineering', 'education_social'],
      suggestedAreaIds: ['science_research', 'technology_engineering'],
      savedCareerIds: ['career_it_technician', 'career_teacher'],
      missions: [
        {
          missionId: 'mission_it_technician',
          careerId: 'career_it_technician',
          careerName: 'Kỹ thuật viên công nghệ thông tin',
          completed: true,
          selfReportedInterest: 4,
          wantToExploreMore: true,
          completedAt: '2026-09-17T09:30:00Z',
          timeSpentSeconds: 410
        },
        {
          missionId: 'mission_teacher',
          careerId: 'career_teacher',
          careerName: 'Giáo viên',
          completed: true,
          selfReportedInterest: 4,
          wantToExploreMore: true,
          completedAt: '2026-09-17T15:00:00Z',
          timeSpentSeconds: 430
        }
      ],
      reflections: [
        {
          id: 'refl_demo_6a',
          studentCode: 'HS-F12V',
          missionId: 'mission_it_technician',
          careerId: 'career_it_technician',
          careerName: 'Kỹ thuật viên công nghệ thông tin',
          before: 'Em nghĩ IT chỉ cần giỏi toán và máy tính.',
          after: 'Em thấy kiên nhẫn kiểm tra từng sợi cáp mạng và giải thích nhẹ nhàng cho người khác cũng rất quan trọng.',
          surprisingThing: 'Sự kiên trì quan trọng hơn là suy nghĩ thông minh chớp nhoáng.',
          stillWondering: 'Ngành này có phù hợp nếu em cũng thích dạy học không?',
          selfReportedInterest: 4,
          wantToExploreMore: true,
          submittedAt: '2026-09-17T09:35:00Z'
        },
        {
          id: 'refl_demo_6b',
          studentCode: 'HS-F12V',
          missionId: 'mission_teacher',
          careerId: 'career_teacher',
          careerName: 'Giáo viên',
          before: 'Em nghĩ giáo viên chuẩn bị bài theo giáo án cũ là được.',
          after: 'Em thấy thầy cô phải tìm tòi phần mềm mới để bài học Tin học hấp dẫn hơn.',
          surprisingThing: 'Có thể kết hợp CNTT vào việc dạy học rất hay.',
          stillWondering: 'Em muốn thử làm giáo viên dạy Tin học trong tương lai.',
          selfReportedInterest: 4,
          wantToExploreMore: true,
          submittedAt: '2026-09-17T15:05:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_teacher',
          careerId: 'career_teacher',
          decision: 'explore_same_career',
          decidedAt: '2026-09-17T15:10:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['mission', 'interview', 'subject'],
        completedActionCount: 2,
        totalActionCount: 3,
        status: 'in_progress'
      }
    },
    {
      studentCode: 'HS-G45X',
      holland: {
        scores: { R: 21, I: 25, A: 13, S: 14, E: 12, C: 22 },
        topInterestGroups: ['I', 'C', 'R'],
        broadInterest: false,
        completedAt: '2026-09-17T16:00:00Z'
      },
      studentSelectedAreaIds: ['science_research'],
      suggestedAreaIds: ['science_research', 'administration_operations'],
      savedCareerIds: [],
      missions: [], // Chưa làm mission
      reflections: [],
      postReflectionDecisions: [],
      actionPlan: {
        created: false,
        actionTypes: [],
        completedActionCount: 0,
        totalActionCount: 0,
        status: 'not_started'
      }
    },
    {
      studentCode: 'HS-H88Z',
      holland: undefined, // Chưa làm Holland
      studentSelectedAreaIds: ['business_management'],
      suggestedAreaIds: [],
      savedCareerIds: [],
      missions: [],
      reflections: [],
      postReflectionDecisions: [],
      actionPlan: {
        created: false,
        actionTypes: [],
        completedActionCount: 0,
        totalActionCount: 0,
        status: 'not_started'
      }
    },
    {
      studentCode: 'HS-K90L',
      holland: {
        scores: { R: 20, I: 18, A: 14, S: 23, E: 16, C: 17 },
        topInterestGroups: ['S', 'R', 'I'],
        broadInterest: false,
        completedAt: '2026-09-18T08:10:00Z'
      },
      studentSelectedAreaIds: ['health_community', 'education_social'],
      suggestedAreaIds: ['health_community', 'agriculture_environment'],
      savedCareerIds: ['career_community_health_worker', 'career_crop_technician'],
      missions: [
        {
          missionId: 'mission_community_health_worker',
          careerId: 'career_community_health_worker',
          careerName: 'Nhân viên y tế cơ sở',
          completed: true,
          selfReportedInterest: 4,
          wantToExploreMore: true,
          completedAt: '2026-09-19T10:00:00Z',
          timeSpentSeconds: 440
        }
      ],
      reflections: [
        {
          id: 'refl_demo_9',
          studentCode: 'HS-K90L',
          missionId: 'mission_community_health_worker',
          careerId: 'career_community_health_worker',
          careerName: 'Nhân viên y tế cơ sở',
          before: 'Em nghĩ nhân viên y tế chủ yếu ngồi trong trạm chờ người dân đến khám.',
          after: 'Em nhận ra nhân viên y tế cơ sở phải đến tận nhà thăm khám và hướng dẫn người già phòng ngừa dịch bệnh.',
          surprisingThing: 'Tình cảm gắn bó với bà con lối xóm rất chân thật.',
          stillWondering: 'Cần rèn luyện những kỹ năng sơ cứu nào ngay từ lớp 9?',
          selfReportedInterest: 4,
          wantToExploreMore: true,
          submittedAt: '2026-09-19T10:05:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_community_health_worker',
          careerId: 'career_community_health_worker',
          decision: 'undecided',
          decidedAt: '2026-09-19T10:10:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['research', 'video'],
        completedActionCount: 1,
        totalActionCount: 2,
        status: 'in_progress'
      }
    },
    {
      studentCode: 'HS-M14Q',
      holland: {
        scores: { R: 16, I: 15, A: 27, S: 19, E: 20, C: 12 },
        topInterestGroups: ['A', 'E', 'S'],
        broadInterest: false,
        completedAt: '2026-09-19T13:40:00Z'
      },
      studentSelectedAreaIds: ['creative_media', 'tourism_service'],
      suggestedAreaIds: ['creative_media', 'business_management'],
      savedCareerIds: ['career_tour_guide'],
      missions: [
        {
          missionId: 'mission_tour_guide',
          careerId: 'career_tour_guide',
          careerName: 'Hướng dẫn viên du lịch',
          completed: true,
          selfReportedInterest: 5,
          wantToExploreMore: true,
          completedAt: '2026-09-20T14:20:00Z',
          timeSpentSeconds: 460
        }
      ],
      reflections: [
        {
          id: 'refl_demo_10',
          studentCode: 'HS-M14Q',
          missionId: 'mission_tour_guide',
          careerId: 'career_tour_guide',
          careerName: 'Hướng dẫn viên du lịch',
          before: 'Em nghĩ thuyết minh du lịch chỉ cần nhớ số liệu lịch sử như sách giáo khoa.',
          after: 'Em thấy một hướng dẫn viên giỏi cần biết kể chuyện cuốn hút, hài hước và truyền tải cảm xúc yêu mến quê hương.',
          surprisingThing: 'Nghệ thuật kể chuyện khiến du khách hào hứng hơn là đọc văn mẫu.',
          stillWondering: 'Cần vốn tiếng Anh mức độ nào để dẫn đoàn khách quốc tế?',
          selfReportedInterest: 5,
          wantToExploreMore: true,
          submittedAt: '2026-09-20T14:25:00Z'
        }
      ],
      postReflectionDecisions: [
        {
          missionId: 'mission_tour_guide',
          careerId: 'career_tour_guide',
          decision: 'explore_same_career',
          decidedAt: '2026-09-20T14:30:00Z'
        }
      ],
      actionPlan: {
        created: true,
        actionTypes: ['research', 'subject'],
        completedActionCount: 2,
        totalActionCount: 2,
        status: 'completed'
      }
    }
  ];
}
