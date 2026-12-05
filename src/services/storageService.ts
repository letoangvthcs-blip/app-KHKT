/**
 * STORAGE SERVICE (LOCAL ABSTRACTION)
 * 
 * Quản lý dữ liệu ẩn danh gắn với studentCode (HS-XXXX).
 * Thiết kế trừu tượng để sau này dễ dàng chuyển tiếp sang Cloud / Firebase / SQL.
 * 
 * TUÂN THỦ NGUYÊN TẮC:
 * - Không thu thập định danh cá nhân (Họ tên, SĐT, Email, v.v.)
 * - Cung cấp cơ chế xóa dữ liệu hoàn toàn khi học sinh yêu cầu.
 */

import { StudentProfile } from '../types';

const STORAGE_KEY_CURRENT_CODE = 'career_explorer_current_student_code';
const STORAGE_KEY_STUDENTS_PREFIX = 'career_explorer_student_';
const STORAGE_KEY_ALL_CODES = 'career_explorer_all_registered_codes';

// Ký tự tạo mã an toàn, loại bỏ I, O, 0, 1 để học sinh không bị nhầm lẫn
const SAFE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateStudentCode(): string {
  let result = '';
  for (let i = 0; i < 4; i++) {
    const randomIndex = Math.floor(Math.random() * SAFE_CHARS.length);
    result += SAFE_CHARS[randomIndex];
  }
  return `HS-${result}`;
}

export function isValidStudentCode(code: string): boolean {
  if (!code) return false;
  const trimmed = code.trim().toUpperCase();
  // Format: HS-XXXX với 4 ký tự chữ hoặc số
  const regex = /^HS-[A-Z0-9]{4}$/;
  return regex.test(trimmed);
}

export function getCurrentStudentCode(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY_CURRENT_CODE);
  } catch {
    return null;
  }
}

export function setCurrentStudentCode(code: string): void {
  try {
    const normalized = code.trim().toUpperCase();
    localStorage.setItem(STORAGE_KEY_CURRENT_CODE, normalized);
    registerStudentCodeIndex(normalized);
  } catch (e) {
    console.error('Không thể lưu mã học sinh:', e);
  }
}

export function clearCurrentSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_CURRENT_CODE);
  } catch (e) {
    console.error('Không thể xóa phiên hiện tại:', e);
  }
}

function registerStudentCodeIndex(code: string): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ALL_CODES);
    const codes: string[] = raw ? JSON.parse(raw) : [];
    if (!codes.includes(code)) {
      codes.push(code);
      localStorage.setItem(STORAGE_KEY_ALL_CODES, JSON.stringify(codes));
    }
  } catch (e) {
    console.error('Không thể cập nhật danh sách mã:', e);
  }
}

export function getAllRegisteredCodes(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ALL_CODES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function createInitialProfile(studentCode: string): StudentProfile {
  const normalized = studentCode.trim().toUpperCase();
  const now = new Date().toISOString();
  return {
    studentCode: normalized,
    hasAssented: true,
    careerExplorations: [],
    reflections: [],
    selfInsights: {
      whatILiked: [],
      whatSurprisedMe: [],
      whatToExploreNext: [],
      whatRemainsUncertain: []
    },
    actionPlan: {
      goals: [
        {
          id: 'goal_init_1',
          title: 'Khám phá ít nhất 2 nhóm nghề trong thư viện',
          description: 'Đọc kỹ thông tin về hoạt động đặc trưng và bối cảnh thực tế.',
          timeframe: 'Trong tuần đầu',
          isCompleted: false,
          category: 'research'
        },
        {
          id: 'goal_init_2',
          title: 'Trải nghiệm 1 nhiệm vụ mô phỏng (Career Mission)',
          description: 'Thử đặt mình vào vai trò công việc để quan sát cảm xúc bản thân.',
          timeframe: 'Trong 2 tuần tới',
          isCompleted: false,
          category: 'mission'
        }
      ],
      personalNotes: '',
      createdAt: now,
      updatedAt: now
    },
    badges: [
      {
        id: 'badge_starter',
        title: 'Nhà Khám Phá Mới',
        description: 'Bắt đầu hành trình tìm hiểu bản thân và thế giới nghề nghiệp.',
        iconName: 'Compass',
        earnedAt: now,
        type: 'exploration_count'
      }
    ],
    createdAt: now,
    updatedAt: now
  };
}

export function getStudentProfile(studentCode: string): StudentProfile | null {
  try {
    const normalized = studentCode.trim().toUpperCase();
    const raw = localStorage.getItem(`${STORAGE_KEY_STUDENTS_PREFIX}${normalized}`);
    if (!raw) return null;
    return JSON.parse(raw) as StudentProfile;
  } catch (e) {
    console.error('Lỗi khi đọc hồ sơ học sinh:', e);
    return null;
  }
}

export function saveStudentProfile(profile: StudentProfile): void {
  try {
    const normalized = profile.studentCode.trim().toUpperCase();
    const updatedProfile: StudentProfile = {
      ...profile,
      studentCode: normalized,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(`${STORAGE_KEY_STUDENTS_PREFIX}${normalized}`, JSON.stringify(updatedProfile));
    registerStudentCodeIndex(normalized);
  } catch (e) {
    console.error('Lỗi khi lưu hồ sơ học sinh:', e);
  }
}

/**
 * Xóa an toàn toàn bộ dữ liệu của học sinh theo studentCode
 */
export function deleteStudentData(studentCode: string): boolean {
  try {
    const normalized = studentCode.trim().toUpperCase();
    localStorage.removeItem(`${STORAGE_KEY_STUDENTS_PREFIX}${normalized}`);
    
    // Xóa khỏi danh sách tổng
    const allCodes = getAllRegisteredCodes();
    const updatedCodes = allCodes.filter(c => c !== normalized);
    localStorage.setItem(STORAGE_KEY_ALL_CODES, JSON.stringify(updatedCodes));

    // Nếu đang là mã hiện tại, giải phóng session
    const currentCode = getCurrentStudentCode();
    if (currentCode === normalized) {
      localStorage.removeItem(STORAGE_KEY_CURRENT_CODE);
    }
    return true;
  } catch (e) {
    console.error('Không thể xóa dữ liệu học sinh:', e);
    return false;
  }
}

const STORAGE_KEY_HOLLAND_DRAFT_PREFIX = 'career_explorer_holland_draft_';

/**
 * Lưu bản nháp câu trả lời trắc nghiệm Holland
 */
export function saveHollandDraftAnswers(studentCode: string, answers: Record<string, number>): void {
  try {
    const normalized = studentCode.trim().toUpperCase();
    localStorage.setItem(`${STORAGE_KEY_HOLLAND_DRAFT_PREFIX}${normalized}`, JSON.stringify(answers));
  } catch (e) {
    console.error('Không thể lưu bản nháp Holland:', e);
  }
}

/**
 * Lấy bản nháp câu trả lời trắc nghiệm Holland
 */
export function getHollandDraftAnswers(studentCode: string): Record<string, number> | null {
  try {
    const normalized = studentCode.trim().toUpperCase();
    const raw = localStorage.getItem(`${STORAGE_KEY_HOLLAND_DRAFT_PREFIX}${normalized}`);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Xóa bản nháp câu trả lời trắc nghiệm Holland
 */
export function clearHollandDraftAnswers(studentCode: string): void {
  try {
    const normalized = studentCode.trim().toUpperCase();
    localStorage.removeItem(`${STORAGE_KEY_HOLLAND_DRAFT_PREFIX}${normalized}`);
  } catch (e) {
    console.error('Không thể xóa bản nháp Holland:', e);
  }
}

/**
 * Lấy dữ liệu ẩn danh phục vụ Dashboard nghiên cứu KHKT
 * TUYỆT ĐỐI KHÔNG chứa thông tin cá nhân định danh.
 */
export function getAllProfilesForResearch(): StudentProfile[] {
  const codes = getAllRegisteredCodes();
  const profiles: StudentProfile[] = [];
  for (const code of codes) {
    const p = getStudentProfile(code);
    if (p) profiles.push(p);
  }
  return profiles;
}
