/**
 * ACTION PLAN SERVICE (MODULE 07)
 * Quản lý Kế hoạch Hành động Học tập & Tìm hiểu 2 tuần tới cho học sinh THCS.
 * 
 * Tuân thủ Project Invariants:
 * - Không áp đặt định hướng, chỉ gợi ý các bước tìm hiểu thực tế, an toàn.
 * - Khuyến khích trò chuyện với thầy cô/gia đình và gắn kết với các môn học trên lớp.
 */

import { StudentProfile, ActionPlan, ActionPlanItem } from '../types';
import { getCareerById } from '../data/careers';
import { generateAiActionPlanGoals, CareerAiContext } from './careerAiService';

export const ACTION_PLAN_CATEGORIES: Record<
  ActionPlanItem['category'],
  { label: string; badgeClass: string }
> = {
  research: {
    label: 'Tìm hiểu tài liệu',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  interview: {
    label: 'Hỏi chuyện người lớn',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  video: {
    label: 'Xem tư liệu thực tế',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  mission: {
    label: 'Nhiệm vụ mô phỏng',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  subject: {
    label: 'Gắn kết môn học',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200'
  }
};

/**
 * Tạo danh sách mục tiêu hành động gợi ý thông minh dựa trên Hồ sơ học sinh
 */
export function generateRecommendedGoals(profile: StudentProfile | null): ActionPlanItem[] {
  const goals: ActionPlanItem[] = [];
  const now = new Date().toISOString();

  // 1. Dựa trên nghề đã lưu (Saved careers)
  const savedCareerId = profile?.savedCareerIds?.[0];
  const savedCareer = savedCareerId ? getCareerById(savedCareerId) : null;

  if (savedCareer) {
    goals.push({
      id: `goal_saved_${Date.now()}_1`,
      title: `Tìm hiểu video 1 ngày làm việc của ${savedCareer.name}`,
      description: `Tìm và xem một video phóng sự ngắn hoặc bài viết về các hoạt động thực tế của người làm nghề ${savedCareer.name}.`,
      timeframe: 'Trong tuần này',
      isCompleted: false,
      category: 'video'
    });

    if (savedCareer.relatedSchoolSubjects.length > 0) {
      const subjectName = savedCareer.relatedSchoolSubjects[0];
      goals.push({
        id: `goal_saved_${Date.now()}_2`,
        title: `Chú ý liên hệ thực tế trong tiết học môn ${subjectName}`,
        description: `Trong tuần tới, chú ý xem các kiến thức và bài tập môn ${subjectName} được ứng dụng như thế nào trong nghề nghiệp.`,
        timeframe: 'Trong 2 tuần tới',
        isCompleted: false,
        category: 'subject'
      });
    }
  }

  // 2. Dựa trên trải nghiệm mô phỏng (Career missions)
  const completedMissionCount = profile?.careerExplorations?.length || 0;
  if (completedMissionCount < 3) {
    goals.push({
      id: `goal_mission_${Date.now()}_3`,
      title: 'Thử sức thêm 1 nhiệm vụ mô phỏng nghề nghiệp mới',
      description: 'Chọn một nhiệm vụ mô phỏng trong nhóm nghề em còn phân vân để quan sát cảm nhận thực tế của bản thân.',
      timeframe: 'Trong tuần này',
      isCompleted: false,
      category: 'mission'
    });
  }

  // 3. Phỏng vấn hỏi chuyện người lớn (Thầy cô, cha mẹ, người quen)
  goals.push({
    id: `goal_interview_${Date.now()}_4`,
    title: 'Hỏi chuyện một người lớn về trải nghiệm chọn nghề ngày trước',
    description: 'Hỏi cha mẹ, thầy cô hoặc một người lớn tin cậy về lý do họ chọn công việc hiện tại và lời khuyên dành cho học sinh THCS.',
    timeframe: 'Trong 2 tuần tới',
    isCompleted: false,
    category: 'interview'
  });

  // 4. Tìm hiểu đường học vấn sau THCS
  goals.push({
    id: `goal_research_${Date.now()}_5`,
    title: 'Tìm hiểu các hướng học tập sau tốt nghiệp THCS tại địa phương',
    description: 'Tra cứu thông tin về các trường THPT, trung cấp nghề hoặc cao đẳng nghề gần khu vực em sinh sống.',
    timeframe: 'Trong 2 tuần tới',
    isCompleted: false,
    category: 'research'
  });

  return goals;
}

/**
 * Khởi tạo hoặc cập nhật ActionPlan cho học sinh
 */
export function createDefaultActionPlan(profile: StudentProfile | null): ActionPlan {
  const now = new Date().toISOString();
  return {
    goals: generateRecommendedGoals(profile),
    personalNotes: 'Em muốn thử sức tìm hiểu thêm các lĩnh vực mới mà không đặt nặng áp lực phải chọn ngay một nghề duy nhất.',
    createdAt: now,
    updatedAt: now
  };
}

/**
 * Tạo mục tiêu gợi ý qua Gemini AI dựa trên thông tin hồ sơ
 */
export async function generateAiGoalsForProfile(profile: StudentProfile | null): Promise<ActionPlanItem[]> {
  const savedCareerNames = (profile?.savedCareerIds || [])
    .map(id => getCareerById(id)?.name)
    .filter(Boolean) as string[];

  const context: CareerAiContext = {
    hollandScores: profile?.hollandResult?.scores,
    topGroups: profile?.hollandResult?.topInterestGroups,
    savedCareerNames,
    wantToExploreAreas: profile?.studentReflections?.wantToExplore
  };

  const rawGoals = await generateAiActionPlanGoals(context);

  return rawGoals.map((g, index) => ({
    id: `goal_ai_${Date.now()}_${index}`,
    title: g.title,
    description: g.description,
    timeframe: g.timeframe,
    category: g.category,
    isCompleted: false
  }));
}
