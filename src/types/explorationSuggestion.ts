import { HollandCategory } from './index';

export type ExplorationEvidenceType =
  | 'student_selected_area'
  | 'saved_career'
  | 'career_explore_more'
  | 'holland_interest';

export interface ExplorationEvidence {
  type: ExplorationEvidenceType;
  areaId: string;
  sourceLabel: string;
  details?: string;
}

export interface ExplorationSuggestion {
  areaId: string;
  areaTitle: string;
  evidence: ExplorationEvidence[];
  relatedCareers: string[]; // Danh sách career IDs ví dụ
  explanation: string;
  explorationActions: string[];
  hasMissionPriorityCareer?: boolean;
  generatedAt: string;
}

export interface ExplorationSuggestionSet {
  // Lĩnh vực học sinh chủ động quan tâm (từ wantToExplore, saved careers, hoặc explore_more)
  studentInitiatedSuggestions: ExplorationSuggestion[];

  // Gợi ý bắt đầu dựa trên liên hệ sở thích Holland (không trùng với studentInitiated)
  primarySuggestions: ExplorationSuggestion[];

  // Các lĩnh vực còn lại để học sinh tự do khám phá ngoài gợi ý
  otherAreas: string[];

  // Đánh dấu hồ sơ sở thích trải rộng (max - min <= 3)
  isBroadInterestProfile: boolean;

  // Thời điểm tạo
  generatedAt: string;
}
