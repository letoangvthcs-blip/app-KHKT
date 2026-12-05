import { 
  HollandCategory, 
  HollandScores, 
  CareerExplorationPreference, 
  PostReflectionDecision,
  PostReflectionDecisionType
} from './index';

/**
 * MODULE 11: RESEARCH DATA MODELS
 * Tuân thủ Project Invariants:
 * - Không có trường định danh cá nhân (họ tên, email, sđt, địa chỉ, ngày sinh...)
 * - Không có career fit %, rank, năng lực, chỉ số thông minh.
 * - Chỉ sử dụng mã ẩn danh HS-XXXX và dữ liệu tự báo cáo, trải nghiệm mô phỏng.
 */

export interface ResearchMissionRecord {
  missionId: string;
  careerId: string;
  careerName: string;
  completed: boolean;
  selfReportedInterest?: number; // 1-5 (mức muốn tìm hiểu thêm, KHÔNG phải career fit)
  wantToExploreMore?: boolean;
  completedAt?: string;
  timeSpentSeconds?: number;
}

export interface ResearchMissionReflection {
  id: string;
  studentCode: string;
  missionId: string;
  careerId: string;
  careerName?: string;
  before?: string;
  after?: string;
  surprisingThing?: string;
  stillWondering?: string;
  selfReportedInterest?: number;
  wantToExploreMore?: boolean;
  submittedAt: string;
}

export interface ResearchStudentRecord {
  studentCode: string;

  holland?: {
    scores: HollandScores;
    topInterestGroups: HollandCategory[];
    broadInterest?: boolean;
    completedAt?: string;
  };

  studentSelectedAreaIds?: string[];
  suggestedAreaIds?: string[];
  savedCareerIds?: string[];
  careerPreferences?: CareerExplorationPreference[];
  missions?: ResearchMissionRecord[];
  reflections?: ResearchMissionReflection[];
  postReflectionDecisions?: PostReflectionDecision[];

  actionPlan?: {
    created: boolean;
    actionTypes?: string[];
    completedActionCount?: number;
    totalActionCount?: number;
    status?: 'not_started' | 'in_progress' | 'completed';
  };

  createdAt?: string;
  updatedAt?: string;
}

export interface ResearchDataset {
  students: ResearchStudentRecord[];
  generatedAt: string;
  version: string;
  sourceType: 'local' | 'imported' | 'demo';
}

/**
 * Cấu trúc mã hóa định tính thủ công cho nhóm nghiên cứu (Mục XXIX & XXXII)
 */
export interface QualitativeCode {
  id: string;
  reflectionId: string;
  studentCode: string;
  missionId: string;
  careerId: string;
  codes: string[];
  researcherNote?: string;
  coderId?: string;
  codedAt: string;
}

/**
 * 9 danh mục mã hóa định tính chuẩn mực (Section XXIX)
 */
export const PREDEFINED_QUALITATIVE_CATEGORIES = [
  'Hiểu thêm nhiệm vụ nghề',
  'Hiểu thêm môi trường làm việc',
  'Nhận ra yêu cầu giao tiếp',
  'Nhận ra yêu cầu giải quyết vấn đề',
  'Nhận ra công việc đa dạng hơn suy nghĩ ban đầu',
  'Củng cố hiểu biết ban đầu',
  'Còn chưa chắc chắn',
  'Muốn tìm hiểu thêm',
  'Khác'
] as const;

export type PredefinedQualitativeCategory = typeof PREDEFINED_QUALITATIVE_CATEGORIES[number];

/**
 * Kiểm tra chất lượng dữ liệu (Section LXVII)
 */
export interface DataQualityIssue {
  type: 
    | 'duplicate_code' 
    | 'invalid_holland' 
    | 'missing_career' 
    | 'missing_mission' 
    | 'invalid_interest' 
    | 'orphan_reflection'
    | 'incomplete_reflection';
  severity: 'error' | 'warning' | 'info';
  studentCode: string;
  description: string;
  details?: Record<string, any>;
}

export interface DataQualityReport {
  totalRecords: number;
  uniqueStudentCodes: number;
  validHollandCount: number;
  validMissionsCount: number;
  validReflectionsCount: number;
  issues: DataQualityIssue[];
  checkedAt: string;
}

/**
 * Trạng thái bộ lọc Dashboard (Section XXXVIII)
 */
export interface ResearchFilterState {
  careerId?: string;
  missionId?: string;
  hollandGroup?: HollandCategory;
  explorationAreaId?: string;
  reflectionCompleteness?: 'all' | 'pair' | 'before_only' | 'after_only';
  missionCompleted?: 'all' | 'yes' | 'no';
  actionPlanStatus?: 'all' | 'created' | 'not_created' | 'has_completed_action';
  startDate?: string;
  endDate?: string;
  searchQuery?: string;
}

/**
 * Bộ chỉ số tổng hợp thống kê mô tả (Section VIII - XXXVII)
 */
export interface ResearchAggregations {
  totalStudents: number;
  hollandCompletedCount: number;
  hollandCompletedRate: number; // e.g. 0.84 = 84%
  missionCompletedStudentCount: number;
  missionCompletedStudentRate: number;
  totalMissionsCompleted: number;
  beforeAfterPairCount: number;
  beforeAfterPairRate: number; // Pairs / Total Completed Missions
  actionPlanCreatedCount: number;
  actionPlanCreatedRate: number;

  // RIASEC Holland
  riasecFrequency: Record<HollandCategory, number>;
  riasecMeanScores: Record<HollandCategory, number>;
  riasecMedianScores: Record<HollandCategory, number>;
  broadInterestCount: number;
  broadInterestRate: number;

  // Lĩnh vực học sinh tự chọn vs Hệ thống gợi ý
  studentSelectedAreasCount: Record<string, number>;
  systemSuggestedAreasCount: Record<string, number>;

  // Nghề được lưu nhiều
  savedCareersCount: Record<string, number>;

  // Career Missions & Hứng thú tự báo cáo
  careerMissionCompletions: Record<string, number>;
  interestDistribution: Record<number, number>; // 1: n, 2: n, ... 5: n
  avgSelfReportedInterest: number | null;
  careerInterestBreakdown: Record<string, { distribution: Record<number, number>; mean: number | null }>;
  wantToExploreMoreBreakdown: Record<string, { exploreMore: number; unsure: number; exploreOthers: number }>;

  // Phản tư trước - sau
  totalBeforeCount: number;
  totalAfterCount: number;
  careerReflectionBreakdown: Record<string, { before: number; after: number; pairs: number }>;

  // Bước khám phá tiếp theo
  postReflectionDecisionsBreakdown: Record<PostReflectionDecisionType | string, number>;

  // Kế hoạch hành động
  actionTypesCount: Record<string, number>;
  totalCompletedActions: number;
  totalPlannedActions: number;
}

/**
 * Biến trong Data Dictionary (Section XLIX & L)
 */
export interface DataDictionaryItem {
  variableName: string;
  label: string;
  type: string;
  meaning: string;
  allowedValues: string;
  researchUse: string;
}
