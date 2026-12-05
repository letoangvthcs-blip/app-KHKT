import { ResearchStudentRecord, DataDictionaryItem } from '../types/research';

/**
 * XUẤT DỮ LIỆU NGHIÊN CỨU ẨN DANH (Section XLI - XLVIII)
 * 
 * Tuân thủ tuyệt đối:
 * - Không chứa thông tin định danh (họ tên, sđt, email, địa chỉ...) (Test 12)
 * - Không chứa nhật ký trò chuyện AI, system prompts
 * - Chống Formula Injection: prefix ' vào các ô bắt đầu bằng =, +, -, @ (Test 7)
 * - Chuẩn hóa UTF-8 BOM (\uFEFF) cho Excel hiển thị tiếng Việt chính xác (Test 6)
 */

/**
 * Khử độc chống Spreadsheet Formula Injection (Section XLVI, Test 7)
 * Xử lý ký tự xuống dòng, dấu phẩy, dấu nháy kép theo chuẩn RFC 4180 (Test 6)
 */
export function sanitizeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) {
    return '""';
  }

  let str = String(value);

  // Chống Formula Injection: nếu bắt đầu bằng =, +, -, @ thì thêm tiền tố '
  if (/^[=+\-@]/.test(str)) {
    str = `'${str}`;
  }

  // Escape dấu nháy kép bên trong chuỗi (" -> "")
  const escaped = str.replace(/"/g, '""');
  return `"${escaped}"`;
}

/**
 * Tải file về máy tính người dùng
 */
export function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8;` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * EXPORT 1: DATASET ĐỊNH LƯỢNG (research_quantitative.csv)
 * Một dòng / studentCode (Section XLII)
 */
export function exportQuantitativeCsv(students: ResearchStudentRecord[], isFiltered = false): void {
  const headers = [
    'studentCode',
    'hollandCompleted',
    'R',
    'I',
    'A',
    'S',
    'E',
    'C',
    'topInterestGroups',
    'broadInterest',
    'selectedAreaIds',
    'suggestedAreaIds',
    'savedCareerCount',
    'completedMissionCount',
    'reflectionPairCount',
    'actionPlanCreated',
    'completedActionCount'
  ];

  const rows: string[] = [];
  rows.push(headers.map(sanitizeCsvCell).join(','));

  students.forEach(s => {
    const hasHolland = Boolean(s.holland && s.holland.scores);
    const r = hasHolland ? s.holland!.scores.R : '';
    const i = hasHolland ? s.holland!.scores.I : '';
    const a = hasHolland ? s.holland!.scores.A : '';
    const sc = hasHolland ? s.holland!.scores.S : '';
    const e = hasHolland ? s.holland!.scores.E : '';
    const c = hasHolland ? s.holland!.scores.C : '';
    const topGroups = hasHolland ? s.holland!.topInterestGroups.join(';') : '';
    const broad = hasHolland ? (s.holland!.broadInterest ? 1 : 0) : '';

    const selAreas = (s.studentSelectedAreaIds || []).join(';');
    const sugAreas = (s.suggestedAreaIds || []).join(';');
    const savedCount = (s.savedCareerIds || []).length;
    const missionCount = (s.missions || []).filter(m => m.completed).length;

    // Đếm số cặp phản tư hoàn chỉnh trước - sau
    const pairCount = (s.reflections || []).filter(refl => 
      Boolean(refl.before && refl.before.trim()) && Boolean(refl.after && refl.after.trim())
    ).length;

    const planCreated = s.actionPlan?.created ? 1 : 0;
    const completedActions = s.actionPlan?.completedActionCount || 0;

    const row = [
      s.studentCode,
      hasHolland ? 1 : 0,
      r,
      i,
      a,
      sc,
      e,
      c,
      topGroups,
      broad,
      selAreas,
      sugAreas,
      savedCount,
      missionCount,
      pairCount,
      planCreated,
      completedActions
    ];

    rows.push(row.map(sanitizeCsvCell).join(','));
  });

  const csvContent = '\uFEFF' + rows.join('\r\n');
  const filename = isFiltered 
    ? `research_quantitative_filtered_${Date.now()}.csv` 
    : `research_quantitative_${Date.now()}.csv`;
  triggerFileDownload(csvContent, filename, 'text/csv');
}

/**
 * EXPORT 2: DỮ LIỆU NHIỆM VỤ MÔ PHỎNG (research_missions.csv)
 * Một dòng / mission result (Section XLIII)
 */
export function exportMissionsCsv(students: ResearchStudentRecord[], isFiltered = false): void {
  const headers = [
    'studentCode',
    'careerId',
    'missionId',
    'completed',
    'selfReportedInterest',
    'wantToExploreMore',
    'completedAt'
  ];

  const rows: string[] = [];
  rows.push(headers.map(sanitizeCsvCell).join(','));

  students.forEach(s => {
    (s.missions || []).forEach(m => {
      const row = [
        s.studentCode,
        m.careerId,
        m.missionId,
        m.completed ? 1 : 0,
        m.selfReportedInterest !== undefined ? m.selfReportedInterest : '',
        m.wantToExploreMore !== undefined ? (m.wantToExploreMore ? 1 : 0) : '',
        m.completedAt || ''
      ];
      rows.push(row.map(sanitizeCsvCell).join(','));
    });
  });

  const csvContent = '\uFEFF' + rows.join('\r\n');
  const filename = isFiltered 
    ? `research_missions_filtered_${Date.now()}.csv` 
    : `research_missions_${Date.now()}.csv`;
  triggerFileDownload(csvContent, filename, 'text/csv');
}

/**
 * EXPORT 3: DỮ LIỆU PHẢN TƯ ĐỊNH TÍNH (research_reflections.csv)
 * Một dòng / reflection record (Section XLIV)
 */
export function exportReflectionsCsv(students: ResearchStudentRecord[], isFiltered = false): void {
  const headers = [
    'studentCode',
    'careerId',
    'missionId',
    'before',
    'after',
    'surprisingThing',
    'stillWondering',
    'selfReportedInterest',
    'wantToExploreMore',
    'completedAt'
  ];

  const rows: string[] = [];
  rows.push(headers.map(sanitizeCsvCell).join(','));

  students.forEach(s => {
    (s.reflections || []).forEach(r => {
      const row = [
        s.studentCode,
        r.careerId,
        r.missionId,
        r.before || '',
        r.after || '',
        r.surprisingThing || '',
        r.stillWondering || '',
        r.selfReportedInterest !== undefined ? r.selfReportedInterest : '',
        r.wantToExploreMore !== undefined ? (r.wantToExploreMore ? 1 : 0) : '',
        r.submittedAt || ''
      ];
      rows.push(row.map(sanitizeCsvCell).join(','));
    });
  });

  const csvContent = '\uFEFF' + rows.join('\r\n');
  const filename = isFiltered 
    ? `research_reflections_filtered_${Date.now()}.csv` 
    : `research_reflections_${Date.now()}.csv`;
  triggerFileDownload(csvContent, filename, 'text/csv');
}

/**
 * EXPORT 4: DỮ LIỆU KẾ HOẠCH HÀNH ĐỘNG (research_action_plans.csv)
 * Một dòng / action item hoặc một dòng / kế hoạch (Section XLV)
 */
export function exportActionPlansCsv(students: ResearchStudentRecord[], isFiltered = false): void {
  const headers = [
    'studentCode',
    'planCreated',
    'planStatus',
    'actionType',
    'targetCareerId',
    'targetAreaId',
    'completed'
  ];

  const rows: string[] = [];
  rows.push(headers.map(sanitizeCsvCell).join(','));

  students.forEach(s => {
    if (s.actionPlan && s.actionPlan.created) {
      const types = s.actionPlan.actionTypes || [];
      if (types.length === 0) {
        rows.push([
          s.studentCode,
          1,
          s.actionPlan.status || 'not_started',
          '',
          '',
          '',
          0
        ].map(sanitizeCsvCell).join(','));
      } else {
        types.forEach((type, idx) => {
          const isCompleted = idx < (s.actionPlan?.completedActionCount || 0) ? 1 : 0;
          rows.push([
            s.studentCode,
            1,
            s.actionPlan?.status || 'in_progress',
            type,
            (s.savedCareerIds || [])[0] || '',
            (s.studentSelectedAreaIds || [])[0] || '',
            isCompleted
          ].map(sanitizeCsvCell).join(','));
        });
      }
    } else {
      rows.push([
        s.studentCode,
        0,
        'not_created',
        '',
        '',
        '',
        0
      ].map(sanitizeCsvCell).join(','));
    }
  });

  const csvContent = '\uFEFF' + rows.join('\r\n');
  const filename = isFiltered 
    ? `research_action_plans_filtered_${Date.now()}.csv` 
    : `research_action_plans_${Date.now()}.csv`;
  triggerFileDownload(csvContent, filename, 'text/csv');
}

/**
 * EXPORT JSON ĐỊNH DẠNG CẤU TRÚC (research_dataset.json)
 * Không chứa AI transcript (Section XLVII, XLVIII)
 */
export function exportDatasetJson(students: ResearchStudentRecord[], isFiltered = false): void {
  const dataset = {
    metadata: {
      title: 'BỘ DỮ LIỆU NGHIÊN CỨU GIÁO DỤC HƯỚNG NGHIỆP THCS',
      disclaimer: 'Dữ liệu ẩn danh phục vụ nghiên cứu mô tả quá trình khám phá. Không dùng đánh giá năng lực hay dự đoán nghề.',
      generatedAt: new Date().toISOString(),
      studentCount: students.length,
      datasetVersion: '1.0-anonymous',
      isFiltered
    },
    students
  };

  const jsonStr = JSON.stringify(dataset, null, 2);
  const filename = isFiltered 
    ? `research_dataset_filtered_${Date.now()}.json` 
    : `research_dataset_${Date.now()}.json`;
  triggerFileDownload(jsonStr, filename, 'application/json');
}

/**
 * BẢNG MÔ TẢ BIẾN NGHIÊN CỨU (DATA DICTIONARY - Section XLIX & L)
 */
export const RESEARCH_DATA_DICTIONARY: DataDictionaryItem[] = [
  {
    variableName: 'studentCode',
    label: 'Mã học sinh ẩn danh',
    type: 'string',
    meaning: 'Mã định danh tạm thời tạo ngẫu nhiên, không liên kết với thông tin cá nhân.',
    allowedValues: 'HS-XXXX (4 ký tự chữ hoa/số)',
    researchUse: 'Khóa chính định danh ẩn danh các phản hồi của cùng một đối tượng nghiên cứu.'
  },
  {
    variableName: 'hollandCompleted',
    label: 'Hoàn thành trắc nghiệm Holland',
    type: 'integer (boolean)',
    meaning: 'Chỉ dấu học sinh đã hoàn thành đủ 30 câu hỏi khám phá sở thích RIASEC.',
    allowedValues: '0 = Chưa, 1 = Đã hoàn thành',
    researchUse: 'Tính tỷ lệ tham gia và phân loại nhóm đã có tín hiệu sở thích ban đầu.'
  },
  {
    variableName: 'R, I, A, S, E, C',
    label: 'Điểm thô nhóm RIASEC',
    type: 'integer',
    meaning: 'Tổng điểm trả lời 5 câu hỏi của từng nhóm (thang Likert 1-5).',
    allowedValues: '6 đến 30 điểm',
    researchUse: 'Thống kê mô tả xu hướng sở thích nhóm. Không phải điểm năng lực hay trí thông minh.'
  },
  {
    variableName: 'topInterestGroups',
    label: 'Nhóm sở thích nổi bật',
    type: 'string (list)',
    meaning: 'Các nhóm Holland có điểm thô cao nhất (bao gồm xử lý đồng hạng).',
    allowedValues: 'Danh sách các chữ cái R, I, A, S, E, C cách nhau bởi dấu chấm phẩy',
    researchUse: 'Đo lường phân bố loại hình sở thích của học sinh THCS trong nghiên cứu.'
  },
  {
    variableName: 'broadInterest',
    label: 'Sở thích trải rộng',
    type: 'integer (boolean)',
    meaning: 'Đánh dấu khi chênh lệch điểm cao nhất và thấp nhất <= 3 (max - min <= 3).',
    allowedValues: '0 = Không, 1 = Có (sở thích đa dạng)',
    researchUse: 'Quan sát tỷ lệ học sinh có mức quan tâm đồng đều ở nhiều lĩnh vực.'
  },
  {
    variableName: 'selectedAreaIds',
    label: 'Lĩnh vực học sinh chủ động chọn',
    type: 'string (list)',
    meaning: 'Mã 9 lĩnh vực học sinh chủ động muốn tìm hiểu trong phần phản tư.',
    allowedValues: 'Mã các lĩnh vực: technology_engineering, science_research, v.v.',
    researchUse: 'So sánh ý chí chủ động của học sinh với kết quả gợi ý từ hệ thống.'
  },
  {
    variableName: 'suggestedAreaIds',
    label: 'Lĩnh vực hệ thống gợi ý làm điểm bắt đầu',
    type: 'string (list)',
    meaning: 'Các lĩnh vực gợi ý dựa trên mô hình liên hệ sở thích Holland.',
    allowedValues: 'Mã 9 lĩnh vực định nghĩa trong hệ thống',
    researchUse: 'Đo lường mức độ đồng quy hoặc khác biệt giữa thuật toán gợi ý và nguyện vọng học sinh.'
  },
  {
    variableName: 'savedCareerCount',
    label: 'Số nghề được lưu',
    type: 'integer',
    meaning: 'Số lượng nghề học sinh đã bấm lưu vào danh sách quan tâm.',
    allowedValues: 'Số nguyên >= 0',
    researchUse: 'Đo lường mức độ chủ động khám phá sâu của học sinh.'
  },
  {
    variableName: 'completedMissionCount',
    label: 'Số lượt hoàn thành nhiệm vụ mô phỏng',
    type: 'integer',
    meaning: 'Tổng số nhiệm vụ Career Missions học sinh đã trải nghiệm qua đủ các bước.',
    allowedValues: 'Số nguyên >= 0',
    researchUse: 'Đo lường sự tham gia vào trải nghiệm thực hành mô phỏng nghề nghiệp.'
  },
  {
    variableName: 'reflectionPairCount',
    label: 'Số cặp phản tư trước - sau đầy đủ',
    type: 'integer',
    meaning: 'Số nhiệm vụ có đủ cả văn bản ghi nhận nhận thức TRƯỚC và SAU trải nghiệm.',
    allowedValues: 'Số nguyên >= 0',
    researchUse: 'Chỉ số chất lượng then chốt phục vụ phân tích thay đổi nhận thức nghề nghiệp.'
  },
  {
    variableName: 'actionPlanCreated',
    label: 'Đã lập kế hoạch hành động',
    type: 'integer (boolean)',
    meaning: 'Học sinh đã thiết lập các mục tiêu khám phá cụ thể cho 2 tuần tiếp theo.',
    allowedValues: '0 = Chưa, 1 = Đã tạo',
    researchUse: 'Đo lường sự chuyển biến từ nhận thức sang hành động thực tiễn.'
  },
  {
    variableName: 'selfReportedInterest',
    label: 'Mức muốn tiếp tục tìm hiểu (Tự báo cáo)',
    type: 'integer',
    meaning: 'Cảm xúc và mức độ hứng thú học sinh tự đánh giá sau khi hoàn thành nhiệm vụ.',
    allowedValues: '1 đến 5 (sao). KHÔNG phải điểm phù hợp nghề nghiệp (career fit).',
    researchUse: 'Đo lường phản ứng tâm lý và hứng thú cá nhân đối với từng nhóm nghề mô phỏng.'
  },
  {
    variableName: 'before',
    label: 'Nhận thức nghề nghiệp TRƯỚC trải nghiệm',
    type: 'text (qualitative)',
    meaning: 'Câu trả lời tự luận: "Trước khi trải nghiệm, em nghĩ công việc này chủ yếu làm gì?"',
    allowedValues: 'Văn bản tiếng Việt nguyên bản của học sinh',
    researchUse: 'Dữ liệu định tính làm đối chứng nhận thức ban đầu (pre-intervention).'
  },
  {
    variableName: 'after',
    label: 'Nhận thức nghề nghiệp SAU trải nghiệm',
    type: 'text (qualitative)',
    meaning: 'Câu trả lời tự luận: "Sau khi trải nghiệm, điều gì về nghề khiến em hiểu khác đi?"',
    allowedValues: 'Văn bản tiếng Việt nguyên bản của học sinh',
    researchUse: 'Dữ liệu định tính then chốt đo lường sự thay đổi góc nhìn về nghề (post-intervention).'
  }
];

export function exportDataDictionaryCsv(): void {
  const headers = ['variableName', 'label', 'type', 'meaning', 'allowedValues', 'researchUse'];
  const rows: string[] = [];
  rows.push(headers.map(sanitizeCsvCell).join(','));

  RESEARCH_DATA_DICTIONARY.forEach(item => {
    rows.push([
      item.variableName,
      item.label,
      item.type,
      item.meaning,
      item.allowedValues,
      item.researchUse
    ].map(sanitizeCsvCell).join(','));
  });

  const csvContent = '\uFEFF' + rows.join('\r\n');
  triggerFileDownload(csvContent, `data_dictionary_${Date.now()}.csv`, 'text/csv');
}
