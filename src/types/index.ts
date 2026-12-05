/**
 * DATA MODELS & TYPES
 * Dự án: KHÁM PHÁ NGHỀ NGHIỆP - TRẢI NGHIỆM ĐỂ HIỂU MÌNH
 * 
 * TUÂN THỦ PROJECT INVARIANTS:
 * - KHÔNG có trường: IQ, intelligence, abilityScore, futureSuccess, careerCompatibility,
 *   gender, health, familyIncome, rank, leaderboard.
 * - Chỉ sử dụng các chỉ số khám phá, tự báo cáo và trải nghiệm mô phỏng.
 */

// 6 nhóm Holland RIASEC
export type HollandCategory = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface HollandScores {
  R: number; // Realistic - Kỹ thuật/Thực hành
  I: number; // Investigative - Nghiên cứu
  A: number; // Artistic - Nghệ thuật/Sáng tạo
  S: number; // Social - Xã hội/Hỗ trợ
  E: number; // Enterprising - Quản lý/Thuyết phục
  C: number; // Conventional - Nghiệp vụ/Tổ chức
}

export interface HollandQuestion {
  id: string;
  group: HollandCategory;
  text: string;
  order: number;
}

export interface HollandAnswer {
  questionId: string;
  value: 1 | 2 | 3 | 4 | 5;
}

export interface HollandGroupInfo {
  code: HollandCategory;
  name: string;
  fullName: string;
  summary: string;
  color: string;
  keywords: string[];
  typicalActivities: string[];
  descriptionFull?: string;
  explorationAdvice?: string;
}

export interface CareerExploration {
  careerId: string;
  careerName: string;
  missionId: string;
  missionTitle: string;
  responses: Record<string, string | number | boolean>;
  selfReportedInterest?: number; // 1-5 (Mức độ muốn tìm hiểu thêm, KHÔNG phải điểm năng lực)
  wantToExploreMore?: boolean;
  completedAt?: string;
  timeSpentSeconds?: number; // Chỉ dùng cho kỹ thuật/nghiên cứu giao diện, KHÔNG dùng tính năng lực
}

export interface Reflection {
  missionId: string;
  careerId: string;
  before?: string; // "Trước khi trải nghiệm, em nghĩ công việc trong nhóm nghề này chủ yếu làm gì?"
  after?: string;  // "Sau khi trải nghiệm, điều gì về nghề khiến em hiểu khác đi?"
  submittedAt: string;
}

export interface ActionPlanItem {
  id: string;
  title: string;
  description: string;
  timeframe: string; // ví dụ: "Trong 2 tuần tới"
  isCompleted: boolean;
  category: 'research' | 'interview' | 'video' | 'mission' | 'subject';
}

export interface ActionPlan {
  goals: ActionPlanItem[];
  personalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  earnedAt: string;
  type: 'exploration_count' | 'holland_completed' | 'mission_completed' | 'reflection_logged';
}

export interface StudentProfile {
  studentCode: string; // Định dạng HS-XXXX
  hasAssented: boolean; // Học sinh đã xác nhận hiểu nguyên tắc khám phá
  
  // Khối 1: Khám phá bản thân
  hollandResult?: {
    scores: HollandScores;
    topInterestGroups: HollandCategory[]; // Danh sách nhóm sở thích nổi bật hiện tại
    completedAt: string;
  };
  hollandCompletedAt?: string;
  explorationProfile?: ExplorationProfile;
  studentReflections?: StudentReflection;

  // Khối 2 & 3: Nhật ký trải nghiệm
  careerExplorations: CareerExploration[];
  reflections: Reflection[];

  // Khối 4: Hồ sơ & Kế hoạch
  selfInsights?: {
    whatILiked?: string[];
    whatSurprisedMe?: string[];
    whatToExploreNext?: string[];
    whatRemainsUncertain?: string[];
  };

  actionPlan?: ActionPlan;
  badges: StudentBadge[];

  // Dữ liệu khám phá nghề (Module 04)
  savedCareerIds?: string[];
  careerPreferences?: CareerExplorationPreference[];
  careerViews?: { careerId: string; firstViewedAt: string }[];
  postReflectionDecisions?: PostReflectionDecision[];

  createdAt: string;
  updatedAt: string;
}

export type PostReflectionDecisionType =
  | 'explore_same_career' // Thử thêm nhiệm vụ cùng nghề
  | 'explore_same_area_diff_career' // Nghề khác cùng lĩnh vực
  | 'explore_different_area' // Lĩnh vực khác
  | 'view_profile' // Xem hồ sơ & kế hoạch hành động
  | 'undecided'; // Chưa quyết định

export interface PostReflectionDecision {
  missionId: string;
  careerId: string;
  decision: PostReflectionDecisionType;
  decidedAt: string;
}

export interface CareerExplorationPreference {
  careerId: string;
  response: 'explore_more' | 'unsure' | 'explore_others_first';
  updatedAt: string;
}

// Cấu trúc thông tin Nghề nghiệp (Module 04 - Chuẩn Source of Truth)
export interface Career {
  id: string;
  name: string;
  shortName?: string;
  explorationAreaId: string;
  relatedRIASEC: HollandCategory[];
  summary: string;
  typicalActivities: string[];
  workEnvironments: string[];
  toolsAndTechnology?: string[];
  relatedSchoolSubjects: string[];
  skillsToExplore: string[];
  educationPathways: string[];
  thingsToConsider: string[];
  explorationActivities: string[];
  reflectionQuestions: string[];
  missionIds?: string[];
  missionPriority?: boolean; // 5 nghề ưu tiên phát triển mô phỏng
  localContext?: string[] | string;
  sourcesNote?: string;
  version: string;

  // Thuộc tính tương thích ngược với code cũ
  careerGroup?: string;
  description?: string;
  workEnvironment?: string[];
  explorationQuestions?: string[];
  missionsCount?: number;
  riasec?: HollandCategory[];
}

export interface MissionOption {
  id: string;
  text: string;
  rationale: string; // Giải thích ý nghĩa thực tế của lựa chọn này trong nghề
}

export interface MissionStep {
  id: string;
  title: string;
  situation: string;
  question: string;
  options: MissionOption[];
  contextHint?: string;
  badge?: string;
}

export interface CareerMission {
  missionId: string;
  careerId: string;
  careerName: string;
  title: string;
  environment: string; // Không gian mô phỏng (ví dụ: Lớp học, Trạm y tế, Vườn ươm...)
  description: string;
  steps: MissionStep[];
  overview?: {
    roleName: string;
    challenge: string;
    learningPoints: string[];
    typicalTools: string[];
  };
}

export interface GroupInterpretation {
  group: HollandCategory;
  title: string;
  currentSignal: string;
  activities: string[];
  exploreBy: string[];
}

export interface CombinedPattern {
  groups: HollandCategory[];
  title: string;
  explanation: string;
  explorationQuestions: string[];
}

export interface ExplorationArea {
  id: string;
  title: string;
  relatedGroups: HollandCategory[];
  description: string;
  iconName?: string;
}

export interface StudentReflection {
  interestingResult?: string;
  surprisingResult?: string;
  wantToExplore?: string[];
  unsureAbout?: string;
  updatedAt?: string;
}

export interface ExplorationProfile {
  dominantGroups: HollandCategory[];
  groupInterpretations: GroupInterpretation[];
  combinedPatterns: CombinedPattern[];
  suggestedExplorationAreas: ExplorationArea[];
  studentReflections?: StudentReflection;
  isBroadInterest?: boolean;
  broadInterestNote?: string;
  generatedAt: string;
}

// Chế độ xem & điều hướng
export type AppRoute =
  | 'home'
  | 'onboarding'
  | 'self-discovery'
  | 'holland-test'
  | 'holland-result'
  | 'discovery-profile'
  | 'explore-next'
  | 'careers'
  | 'career-detail'
  | 'missions'
  | 'assistant'
  | 'profile'
  | 'research';

export * from './explorationSuggestion';
