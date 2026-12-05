import { 
  ResearchStudentRecord, 
  DataQualityReport, 
  DataQualityIssue 
} from '../types/research';

/**
 * KIỂM TRA CHẤT LƯỢNG DỮ LIỆU NGHIÊN CỨU (Section LXVII - LXX)
 * 
 * Nguyên tắc:
 * - Chỉ phát hiện và báo cáo; KHÔNG tự ý âm thầm sửa hoặc xóa dữ liệu gốc (Section LXVIII).
 * - Nhận diện trùng mã, điểm Holland ngoài khoảng chuẩn 6-30, điểm hứng thú ngoài 1-5, v.v.
 */
export function validateResearchDataset(students: ResearchStudentRecord[]): DataQualityReport {
  const issues: DataQualityIssue[] = [];
  const seenCodes = new Set<string>();
  const duplicateCodes = new Set<string>();

  let validHollandCount = 0;
  let validMissionsCount = 0;
  let validReflectionsCount = 0;

  students.forEach((student, index) => {
    const code = student.studentCode;

    // 1. Kiểm tra mã học sinh trùng lặp (Section LXX, Test 8)
    if (!code) {
      issues.push({
        type: 'duplicate_code',
        severity: 'error',
        studentCode: `RECORD_INDEX_${index}`,
        description: 'Bản ghi thiếu mã học sinh (studentCode).'
      });
    } else {
      if (seenCodes.has(code)) {
        duplicateCodes.add(code);
        issues.push({
          type: 'duplicate_code',
          severity: 'error',
          studentCode: code,
          description: `Phát hiện mã học sinh trùng lặp trong bộ dữ liệu: ${code}. Hệ thống giữ nguyên bản ghi và đánh dấu cảnh báo.`
        });
      } else {
        seenCodes.add(code);
      }
    }

    // 2. Kiểm tra tính hợp lệ của điểm Holland (Test 9: R=31 -> error)
    if (student.holland) {
      const scores = student.holland.scores;
      if (!scores) {
        issues.push({
          type: 'invalid_holland',
          severity: 'error',
          studentCode: code,
          description: 'Bản ghi Holland thiếu đối tượng điểm số (scores).'
        });
      } else {
        const groups: Array<keyof typeof scores> = ['R', 'I', 'A', 'S', 'E', 'C'];
        let hasInvalidGroup = false;

        for (const g of groups) {
          const val = scores[g];
          if (typeof val !== 'number' || isNaN(val) || val < 6 || val > 30) {
            hasInvalidGroup = true;
            issues.push({
              type: 'invalid_holland',
              severity: 'error',
              studentCode: code,
              description: `Điểm nhóm ${g} không hợp lệ (${val}). Điểm Holland chuẩn phải là số nguyên từ 6 đến 30.`,
              details: { group: g, value: val }
            });
          }
        }

        if (!hasInvalidGroup) {
          validHollandCount++;
        }
      }
    }

    // 3. Kiểm tra các lượt trải nghiệm Mission
    if (student.missions && student.missions.length > 0) {
      student.missions.forEach((m) => {
        let isMissionValid = true;

        if (!m.missionId) {
          isMissionValid = false;
          issues.push({
            type: 'missing_mission',
            severity: 'error',
            studentCode: code,
            description: 'Lượt trải nghiệm bị thiếu missionId.'
          });
        }

        if (!m.careerId) {
          isMissionValid = false;
          issues.push({
            type: 'missing_career',
            severity: 'error',
            studentCode: code,
            description: `Lượt trải nghiệm ${m.missionId} bị thiếu careerId.`
          });
        }

        // Test 10: selfReportedInterest = 7 -> invalid
        if (m.selfReportedInterest !== undefined && m.selfReportedInterest !== null) {
          if (
            typeof m.selfReportedInterest !== 'number' || 
            m.selfReportedInterest < 1 || 
            m.selfReportedInterest > 5
          ) {
            isMissionValid = false;
            issues.push({
              type: 'invalid_interest',
              severity: 'warning',
              studentCode: code,
              description: `Mức hứng thú tự báo cáo không hợp lệ (${m.selfReportedInterest}). Thang đo chuẩn là 1 đến 5 sao.`,
              details: { missionId: m.missionId, value: m.selfReportedInterest }
            });
          }
        }

        if (isMissionValid) {
          validMissionsCount++;
        }
      });
    }

    // 4. Kiểm tra các bản ghi phản tư (Reflections)
    if (student.reflections && student.reflections.length > 0) {
      student.reflections.forEach((r) => {
        let isReflValid = true;

        if (!r.missionId) {
          isReflValid = false;
          issues.push({
            type: 'missing_mission',
            severity: 'error',
            studentCode: code,
            description: 'Bản ghi phản tư bị thiếu missionId.'
          });
        }

        // Kiểm tra orphan reflection (phản tư nhưng không thấy trong danh sách mission)
        const hasMatchingMission = (student.missions || []).some(m => m.missionId === r.missionId);
        if (!hasMatchingMission) {
          issues.push({
            type: 'orphan_reflection',
            severity: 'info',
            studentCode: code,
            description: `Bản ghi phản tư cho nhiệm vụ ${r.missionId} không tìm thấy bản ghi hoàn thành mission tương ứng.`
          });
        }

        // Kiểm tra phản tư khuyết trước hoặc sau
        if (!r.before && r.after) {
          issues.push({
            type: 'incomplete_reflection',
            severity: 'info',
            studentCode: code,
            description: `Nhiệm vụ ${r.missionId} có phản tư sau nhưng khuyết phản tư trước.`
          });
        } else if (r.before && !r.after) {
          issues.push({
            type: 'incomplete_reflection',
            severity: 'info',
            studentCode: code,
            description: `Nhiệm vụ ${r.missionId} có phản tư trước nhưng chưa hoàn thành phản tư sau.`
          });
        }

        if (isReflValid) {
          validReflectionsCount++;
        }
      });
    }
  });

  return {
    totalRecords: students.length,
    uniqueStudentCodes: seenCodes.size,
    validHollandCount,
    validMissionsCount,
    validReflectionsCount,
    issues,
    checkedAt: new Date().toISOString()
  };
}
