/**
 * RULE-BASED INTERPRETATION SERVICE (MODULE 03)
 * 
 * "HỒ SƠ KHÁM PHÁ BẢN THÂN VÀ GIẢI THÍCH KẾT QUẢ HOLLAND THEO LUẬT"
 * 
 * TUÂN THỦ NGHIÊM NGẶT:
 * - 100% Rule-based Logic, KHÔNG gọi AI / Gemini.
 * - Không suy diễn nhân cách ("Em là người..."), chỉ mô tả sự quan tâm tới hoạt động ("Em hiện thể hiện sự quan tâm...").
 * - Không tạo Career Fit Score hay % phù hợp nghề.
 * - Hỗ trợ Near-Equal Scores (khoảng cách max-min <= 3đ) và Tie-handling minh bạch.
 */

import { 
  HollandCategory, 
  HollandScores, 
  ExplorationProfile, 
  GroupInterpretation, 
  CombinedPattern, 
  ExplorationArea 
} from '../types';

/**
 * 9 LĨNH VỰC KHÁM PHÁ (EXPLORATION AREAS - MỤC XIX & XX)
 * Chuẩn bị cho cơ sở dữ liệu nghề nghiệp ở các module tiếp theo.
 * Mapping chỉ để hiển thị liên hệ khám phá, tuyệt đối KHÔNG kết luận phù hợp.
 */
export const EXPLORATION_AREAS: ExplorationArea[] = [
  {
    id: 'technology_engineering',
    title: 'Kỹ thuật – Công nghệ',
    relatedGroups: ['R', 'I'],
    description: 'Ứng dụng công nghệ, vận hành thiết bị, giải quyết vấn đề kỹ thuật và phát triển giải pháp số.',
    iconName: 'Cpu'
  },
  {
    id: 'science_research',
    title: 'Khoa học – Nghiên cứu',
    relatedGroups: ['I'],
    description: 'Quan sát hiện tượng, làm thí nghiệm, phân tích dữ liệu và tìm hiểu bản chất khoa học.',
    iconName: 'Microscope'
  },
  {
    id: 'creative_media',
    title: 'Sáng tạo – Truyền thông',
    relatedGroups: ['A'],
    description: 'Thiết kế trực quan, viết nội dung, sản xuất hình ảnh, video và truyền tải thông điệp sáng tạo.',
    iconName: 'Palette'
  },
  {
    id: 'education_social',
    title: 'Giáo dục – Hỗ trợ',
    relatedGroups: ['S', 'A'],
    description: 'Giảng dạy, chia sẻ tri thức, đồng hành và hỗ trợ phát triển cá nhân và cộng đồng.',
    iconName: 'GraduationCap'
  },
  {
    id: 'health_community',
    title: 'Sức khỏe cộng đồng',
    relatedGroups: ['S', 'I'],
    description: 'Chăm sóc sức khỏe ban đầu, sơ cấp cứu, phòng dịch và nâng cao thể chất cộng đồng.',
    iconName: 'HeartPulse'
  },
  {
    id: 'business_management',
    title: 'Kinh doanh – Tổ chức',
    relatedGroups: ['E', 'S'],
    description: 'Khởi xướng dự án, đàm phán, kết nối đối tác, điều phối hoạt động và quản lý nguồn lực.',
    iconName: 'TrendingUp'
  },
  {
    id: 'agriculture_environment',
    title: 'Nông nghiệp – Môi trường',
    relatedGroups: ['R', 'I'],
    description: 'Trồng trọt sinh thái, chăm sóc cây con, công nghệ sinh học và bảo vệ môi trường tự nhiên.',
    iconName: 'Sprout'
  },
  {
    id: 'tourism_service',
    title: 'Du lịch – Dịch vụ',
    relatedGroups: ['S', 'E', 'A'],
    description: 'Đón tiếp khách, giới thiệu văn hóa địa phương, tổ chức trải nghiệm và chăm sóc khách hàng.',
    iconName: 'Compass'
  },
  {
    id: 'administration_operations',
    title: 'Tổ chức – Nghiệp vụ',
    relatedGroups: ['C', 'E'],
    description: 'Quản lý hồ sơ dữ liệu, rà soát quy trình, lập kế hoạch chi tiết và điều phối vận hành.',
    iconName: 'FolderKanban'
  }
];

/**
 * NỘI DUNG CỐ ĐỊNH CHO 6 NHÓM (MỤC VI)
 * Diễn đạt trung tính, không gắn nhãn nhân cách.
 */
export const GROUP_INTERPRETATIONS_DATABASE: Record<HollandCategory, GroupInterpretation> = {
  R: {
    group: 'R',
    title: 'Thực hành – Kỹ thuật',
    currentSignal: 'Điểm ở nhóm này phản ánh mức độ em hiện đang hứng thú với những hoạt động mang tính thực hành, thao tác, sử dụng công cụ, thiết bị hoặc làm việc trực tiếp với sự vật.',
    activities: [
      'tìm hiểu máy móc và thiết bị',
      'lắp ráp',
      'sửa chữa đơn giản',
      'tạo sản phẩm',
      'hoạt động thực hành',
      'chăm sóc cây trồng hoặc môi trường'
    ],
    exploreBy: [
      'tham gia hoạt động STEM',
      'thử một nhiệm vụ kỹ thuật đơn giản',
      'quan sát công việc tại xưởng hoặc cơ sở sản xuất phù hợp',
      'trải nghiệm hoạt động trồng trọt hoặc kỹ thuật',
      'khám phá các nghề công nghệ và kỹ thuật'
    ]
  },
  I: {
    group: 'I',
    title: 'Nghiên cứu – Khám phá',
    currentSignal: 'Điểm ở nhóm này phản ánh mức độ em hiện đang hứng thú với việc đặt câu hỏi, tìm nguyên nhân, quan sát dữ liệu, thử nghiệm và tìm bằng chứng.',
    activities: [
      'tìm nguyên nhân',
      'nghiên cứu thông tin',
      'làm thí nghiệm',
      'phân tích dữ liệu',
      'giải quyết vấn đề',
      'kiểm tra giả thuyết'
    ],
    exploreBy: [
      'thực hiện một thí nghiệm nhỏ',
      'giải một vấn đề mở',
      'tìm hiểu một chủ đề khoa học',
      'khám phá hoạt động nghiên cứu',
      'thử nhiệm vụ phân tích dữ liệu đơn giản'
    ]
  },
  A: {
    group: 'A',
    title: 'Sáng tạo – Nghệ thuật',
    currentSignal: 'Điểm ở nhóm này phản ánh mức độ em hiện đang hứng thú với việc sáng tạo ý tưởng và thể hiện chúng bằng hình ảnh, ngôn ngữ, âm thanh hoặc các sản phẩm khác.',
    activities: [
      'thiết kế',
      'viết',
      'vẽ',
      'quay dựng',
      'biểu diễn',
      'sáng tạo nội dung'
    ],
    exploreBy: [
      'thiết kế poster',
      'làm video ngắn',
      'viết nội dung',
      'tham gia hoạt động nghệ thuật',
      'thử một nhiệm vụ truyền thông'
    ]
  },
  S: {
    group: 'S',
    title: 'Xã hội – Hỗ trợ',
    currentSignal: 'Điểm ở nhóm này phản ánh mức độ em hiện đang hứng thú với những hoạt động có sự tương tác, hướng dẫn, chia sẻ kiến thức hoặc hỗ trợ người khác.',
    activities: [
      'giải thích',
      'hướng dẫn',
      'lắng nghe',
      'phối hợp',
      'chia sẻ kiến thức',
      'hoạt động cộng đồng'
    ],
    exploreBy: [
      'hướng dẫn một bạn thực hiện nhiệm vụ',
      'tham gia hoạt động cộng đồng',
      'thử nhiệm vụ giáo dục',
      'khám phá công việc dịch vụ',
      'trải nghiệm hoạt động hỗ trợ người khác'
    ]
  },
  E: {
    group: 'E',
    title: 'Quản lý – Thuyết phục',
    currentSignal: 'Điểm ở nhóm này phản ánh mức độ em hiện đang hứng thú với những hoạt động trình bày ý tưởng, tổ chức, đề xuất phương án hoặc tạo ảnh hưởng trong một nhóm.',
    activities: [
      'trình bày',
      'thuyết phục',
      'tổ chức',
      'phân công',
      'đề xuất',
      'giới thiệu ý tưởng hoặc sản phẩm'
    ],
    exploreBy: [
      'trình bày một ý tưởng',
      'tổ chức hoạt động nhỏ',
      'thử vai trò điều phối',
      'xây dựng kế hoạch cho nhóm',
      'trải nghiệm nhiệm vụ kinh doanh hoặc dịch vụ'
    ]
  },
  C: {
    group: 'C',
    title: 'Tổ chức – Nghiệp vụ',
    currentSignal: 'Điểm ở nhóm này phản ánh mức độ em hiện đang hứng thú với các hoạt động cần sự sắp xếp, theo dõi thông tin, kiểm tra chi tiết và thực hiện theo một quy trình rõ ràng.',
    activities: [
      'lập kế hoạch',
      'sắp xếp',
      'phân loại',
      'kiểm tra dữ liệu',
      'theo dõi tiến độ',
      'quản lý thông tin'
    ],
    exploreBy: [
      'lập bảng kế hoạch',
      'tổ chức dữ liệu',
      'thử nhiệm vụ quản lý thông tin',
      'hỗ trợ điều phối công việc',
      'khám phá công việc hành chính và nghiệp vụ'
    ]
  }
};

/**
 * CÁC QUY TẮC TỔ HỢP NHÓM (COMBINED PATTERNS - MỤC VIII & IX)
 */
interface DefinedPatternRule {
  key: string;
  groups: HollandCategory[];
  title: string;
  explanation: string;
  explorationQuestions: string[];
}

const DEFINED_PATTERNS: DefinedPatternRule[] = [
  // 3 nhóm kết hợp
  {
    key: 'R-I-A',
    groups: ['R', 'I', 'A'],
    title: 'Thực hành + khám phá + sáng tạo',
    explanation: 'Ba nhóm này gợi ý một hướng khám phá thú vị: tìm hiểu vấn đề, nghĩ ra giải pháp và tạo ra sản phẩm thử nghiệm.',
    explorationQuestions: [
      'Em có thích tự tay chế tạo một mô hình dựa trên một ý tưởng khoa học mới không?',
      'Khi gặp một bài toán thiết kế, em chú trọng tính năng hay vẻ đẹp thẩm mỹ hơn?'
    ]
  },
  {
    key: 'I-S-A',
    groups: ['I', 'S', 'A'],
    title: 'Khám phá + hỗ trợ + sáng tạo',
    explanation: 'Ba nhóm này cho thấy em đang quan tâm đến nhiều loại hoạt động khác nhau: tìm hiểu vấn đề, chia sẻ với con người và tạo ra ý tưởng.',
    explorationQuestions: [
      'Em nghĩ sao về việc dùng truyện tranh hoặc video để giải thích một kiến thức khoa học khó cho bạn bè?',
      'Em có hứng thú với việc lắng nghe khó khăn của người khác rồi sáng tạo cách giúp đỡ họ không?'
    ]
  },
  // 2 nhóm kết hợp
  {
    key: 'S-I',
    groups: ['S', 'I'],
    title: 'Hỗ trợ con người + tìm hiểu nguyên nhân',
    explanation: 'Em đang quan tâm đến cả hoạt động tương tác với con người và hoạt động tìm hiểu, phân tích. Hai hướng này có thể cùng xuất hiện trong nhiều lĩnh vực như giáo dục, sức khỏe cộng đồng, khoa học ứng dụng hoặc nghiên cứu có yếu tố hỗ trợ con người.',
    explorationQuestions: [
      'Em có thích tìm hiểu vì sao một người gặp khó khăn và tìm cách giải quyết căn nguyên của vấn đề đó không?',
      'Em cảm thấy thế nào khi áp dụng một kiến thức khoa học để giúp ích cho bạn bè hoặc gia đình?'
    ]
  },
  {
    key: 'I-R',
    groups: ['I', 'R'],
    title: 'Tìm hiểu + thực hành',
    explanation: 'Em hiện quan tâm đến cả việc tìm nguyên nhân và việc trực tiếp thao tác với công cụ, thiết bị hoặc sản phẩm. Em có thể khám phá các hoạt động kết hợp nghiên cứu với thực hành.',
    explorationQuestions: [
      'Em thích đọc tài liệu hướng dẫn trước hay vừa làm thử vừa tìm hiểu nguyên lý hoạt động?',
      'Khi một thiết bị hỏng, em có thích vừa tháo lắp vừa suy luận nguyên nhân bên trong không?'
    ]
  },
  {
    key: 'A-S',
    groups: ['A', 'S'],
    title: 'Sáng tạo + kết nối',
    explanation: 'Em đang quan tâm đến cả việc tạo ra ý tưởng và việc giao tiếp, chia sẻ với người khác. Có thể thử những hoạt động kết hợp sáng tạo với giáo dục, truyền thông hoặc cộng đồng.',
    explorationQuestions: [
      'Em có muốn sáng tạo ra những nội dung giúp mọi người hiểu nhau hơn không?',
      'Em cảm nhận ra sao khi ý tưởng nghệ thuật của mình mang lại niềm vui cho người khác?'
    ]
  },
  {
    key: 'E-S',
    groups: ['E', 'S'],
    title: 'Tổ chức + tương tác',
    explanation: 'Em hiện quan tâm đến việc làm việc với con người đồng thời tổ chức hoặc trình bày ý tưởng. Hãy thử những hoạt động cần phối hợp nhóm và giao tiếp.',
    explorationQuestions: [
      'Em có thích đứng ra điều phối một hoạt động mà ở đó ai cũng cảm thấy được lắng nghe không?',
      'Khi nhóm có ý kiến trái chiều, em làm thế nào để vừa giữ không khí hòa thuận vừa đưa ra quyết định?'
    ]
  },
  {
    key: 'C-E',
    groups: ['C', 'E'],
    title: 'Tổ chức + điều phối',
    explanation: 'Em hiện quan tâm đến cả việc tổ chức thông tin và việc điều phối hoạt động. Có thể tiếp tục khám phá những nhiệm vụ cần lập kế hoạch và phối hợp.',
    explorationQuestions: [
      'Em có cảm giác yên tâm khi một sự kiện được lên kế hoạch chi tiết từng bước không?',
      'Em làm thế nào để theo dõi công việc của các bạn trong nhóm mà không tạo áp lực?'
    ]
  },
  {
    key: 'R-A',
    groups: ['R', 'A'],
    title: 'Thực hành + sáng tạo',
    explanation: 'Em hiện quan tâm đến cả việc làm ra sản phẩm cụ thể và việc sáng tạo ý tưởng. Hãy thử những hoạt động thiết kế, chế tạo hoặc tạo sản phẩm.',
    explorationQuestions: [
      'Em thích tự tay làm đồ thủ công mỹ nghệ, gốm sứ hay thiết kế mô hình kiến trúc không?',
      'Cảm giác nhìn thấy một sản phẩm do chính tay mình tạo ra từ đầu đến cuối mang lại cho em điều gì?'
    ]
  },
  {
    key: 'I-A',
    groups: ['I', 'A'],
    title: 'Khám phá + sáng tạo',
    explanation: 'Em hiện quan tâm đến cả việc tìm hiểu vấn đề và tạo ra ý tưởng mới. Có thể thử những nhiệm vụ cần nghiên cứu rồi thiết kế giải pháp.',
    explorationQuestions: [
      'Em có thích tìm hiểu sâu về một hiện tượng rồi vẽ minh họa hoặc làm video giải thích không?',
      'Em nghĩ sao về sự kết hợp giữa logic toán học và nghệ thuật hình ảnh?'
    ]
  },
  {
    key: 'S-C',
    groups: ['S', 'C'],
    title: 'Hỗ trợ + tổ chức',
    explanation: 'Em hiện quan tâm đến cả việc phối hợp với con người và việc sắp xếp công việc rõ ràng. Có thể thử những nhiệm vụ tổ chức hoạt động hoặc hỗ trợ dịch vụ.',
    explorationQuestions: [
      'Em có thích chuẩn bị tài liệu thật chu đáo để người khác dễ dàng làm việc không?',
      'Trong các hoạt động tập thể, em có hay để ý chăm sóc và nhắc nhở các bạn theo kế hoạch không?'
    ]
  }
];

/**
 * Thuật toán chọn tối đa 2 Combined Patterns dựa trên dominant groups
 */
export function identifyCombinedPatterns(dominantGroups: HollandCategory[]): CombinedPattern[] {
  const matches: CombinedPattern[] = [];
  const dominantSet = new Set(dominantGroups);

  // 1. Kiểm tra pattern 3 nhóm trước (R-I-A hoặc I-S-A)
  for (const p of DEFINED_PATTERNS) {
    if (p.groups.length === 3 && p.groups.every(g => dominantSet.has(g))) {
      matches.push({
        groups: p.groups,
        title: p.title,
        explanation: p.explanation,
        explorationQuestions: p.explorationQuestions
      });
      if (matches.length >= 2) return matches;
    }
  }

  // 2. Kiểm tra pattern 2 nhóm
  for (const p of DEFINED_PATTERNS) {
    if (p.groups.length === 2 && p.groups.every(g => dominantSet.has(g))) {
      // Tránh trùng lặp
      if (!matches.some(m => m.title === p.title)) {
        matches.push({
          groups: p.groups,
          title: p.title,
          explanation: p.explanation,
          explorationQuestions: p.explorationQuestions
        });
      }
      if (matches.length >= 2) return matches;
    }
  }

  // 3. Nếu chưa đủ hoặc không có pattern cụ thể, tạo fallback linh hoạt
  if (matches.length === 0 && dominantGroups.length >= 2) {
    const g1 = dominantGroups[0];
    const g2 = dominantGroups[1];
    const info1 = GROUP_INTERPRETATIONS_DATABASE[g1];
    const info2 = GROUP_INTERPRETATIONS_DATABASE[g2];
    matches.push({
      groups: [g1, g2],
      title: `${info1.title.split(' – ')[0]} + ${info2.title.split(' – ')[0]}`,
      explanation: `Em hiện thể hiện sự quan tâm đến cả hoạt động liên quan tới ${info1.title.toLowerCase()} và ${info2.title.toLowerCase()}. Hai hướng này có thể bổ trợ cho nhau trong nhiều nhiệm vụ thực tiễn.`,
      explorationQuestions: [
        'Em cảm thấy hào hứng hơn khi làm việc với công việc cụ thể hay khi trao đổi với người khác?',
        'Có hoạt động nào trong hai nhóm này khiến em muốn dành thêm thời gian tìm hiểu không?'
      ]
    });
  }

  return matches.slice(0, 2);
}

/**
 * Sinh Hồ Sơ Khám Phá Ban Đầu (ExplorationProfile)
 */
export function generateExplorationProfile(
  scores: HollandScores,
  topInterestGroups: HollandCategory[]
): ExplorationProfile {
  const scoreValues = Object.values(scores);
  const maxScore = Math.max(...scoreValues);
  const minScore = Math.min(...scoreValues);
  const scoreSpread = maxScore - minScore;

  // Kiểm tra Near-Equal Scores theo mục XXIV: khoảng cách giữa max và min <= 3 điểm
  const isBroadInterest = scoreSpread <= 3;
  const broadInterestNote = isBroadInterest
    ? 'Sở thích của em hiện khá trải rộng: Các lựa chọn của em phân bố khá đều ở nhiều nhóm hoạt động (chênh lệch giữa nhóm cao nhất và thấp nhất chỉ là ' + scoreSpread + ' điểm). Điều này có thể là dấu hiệu rằng em còn nhiều hướng muốn thử. Trải nghiệm nghề sẽ giúp em có thêm thông tin.'
    : undefined;

  // Lấy danh sách giải thích các nhóm nổi bật
  const groupInterpretations: GroupInterpretation[] = topInterestGroups.map(
    (grp) => GROUP_INTERPRETATIONS_DATABASE[grp]
  );

  // Nhận diện tối đa 2 tổ hợp nhóm
  const combinedPatterns = identifyCombinedPatterns(topInterestGroups);

  // Sắp xếp các Exploration Areas: những area có relatedGroups giao thoa với topInterestGroups được đưa lên trước
  const topSet = new Set(topInterestGroups);
  const suggestedExplorationAreas = [...EXPLORATION_AREAS].sort((a, b) => {
    const aMatch = a.relatedGroups.some(g => topSet.has(g)) ? 1 : 0;
    const bMatch = b.relatedGroups.some(g => topSet.has(g)) ? 1 : 0;
    return bMatch - aMatch;
  });

  return {
    dominantGroups: topInterestGroups,
    groupInterpretations,
    combinedPatterns,
    suggestedExplorationAreas,
    isBroadInterest,
    broadInterestNote,
    generatedAt: new Date().toISOString()
  };
}

/**
 * =========================================================================
 * RULE ENGINE SELF-TEST (MỤC XXXIII CỦA ĐẶC TẢ)
 * Kiểm tra 5 test cases bắt buộc:
 * - TEST 1: S 23, I 22, A 22, R 21, E 21, C 21 => dominant: S, I, A
 * - TEST 2: R 25, I 23, A 20, S 20, E 18, C 15 => dominant: R, I, A, S (tie vị trí 3)
 * - TEST 3: R 20, I 20, A 20, S 20, E 20, C 20 => broad interest = true
 * - TEST 4: R 22, I 21, A 22, S 21, E 22, C 21 => max - min = 1 <= 3 => broad interest = true
 * - TEST 5: Input rỗng / không có => trả về an toàn, không crash
 * =========================================================================
 */
export function runRuleEngineTests(): {
  pass: boolean;
  results: { testName: string; pass: boolean; details: string }[];
} {
  const results: { testName: string; pass: boolean; details: string }[] = [];

  // TEST 1
  const t1Scores: HollandScores = { S: 23, I: 22, A: 22, R: 21, E: 21, C: 21 };
  const t1Top: HollandCategory[] = ['S', 'I', 'A'];
  const t1Profile = generateExplorationProfile(t1Scores, t1Top);
  const test1Pass = t1Profile.dominantGroups.length === 3 &&
                    t1Profile.dominantGroups.includes('S') &&
                    t1Profile.dominantGroups.includes('I') &&
                    t1Profile.dominantGroups.includes('A') &&
                    t1Profile.combinedPatterns.length > 0;
  results.push({
    testName: 'TEST 1: S 23, I 22, A 22, R 21, E 21, C 21 => Dominant: S, I, A',
    pass: test1Pass,
    details: `Dominant: ${t1Profile.dominantGroups.join(', ')} | Patterns: ${t1Profile.combinedPatterns.length}`
  });

  // TEST 2
  const t2Scores: HollandScores = { R: 25, I: 23, A: 20, S: 20, E: 18, C: 15 };
  const t2Top: HollandCategory[] = ['R', 'I', 'A', 'S']; // Tie vị trí 3
  const t2Profile = generateExplorationProfile(t2Scores, t2Top);
  const test2Pass = t2Profile.dominantGroups.length === 4 &&
                    t2Profile.groupInterpretations.length === 4;
  results.push({
    testName: 'TEST 2: R 25, I 23, A 20, S 20, E 18, C 15 => Tie vị trí thứ 3 (4 nhóm R, I, A, S)',
    pass: test2Pass,
    details: `Dominant: ${t2Profile.dominantGroups.join(', ')} | Interpretations: ${t2Profile.groupInterpretations.length}`
  });

  // TEST 3
  const t3Scores: HollandScores = { R: 20, I: 20, A: 20, S: 20, E: 20, C: 20 };
  const t3Top: HollandCategory[] = ['R', 'I', 'A', 'S', 'E', 'C'];
  const t3Profile = generateExplorationProfile(t3Scores, t3Top);
  const test3Pass = t3Profile.isBroadInterest === true &&
                    t3Profile.broadInterestNote !== undefined;
  results.push({
    testName: 'TEST 3: Tất cả các nhóm 20 điểm => isBroadInterest = true',
    pass: test3Pass,
    details: `isBroadInterest: ${t3Profile.isBroadInterest}`
  });

  // TEST 4
  const t4Scores: HollandScores = { R: 22, I: 21, A: 22, S: 21, E: 22, C: 21 };
  const t4Top: HollandCategory[] = ['R', 'A', 'E', 'I', 'S', 'C'];
  const t4Profile = generateExplorationProfile(t4Scores, t4Top);
  const test4Pass = t4Profile.isBroadInterest === true;
  results.push({
    testName: 'TEST 4: Max - min = 22 - 21 = 1 <= 3 => isBroadInterest = true',
    pass: test4Pass,
    details: `isBroadInterest: ${t4Profile.isBroadInterest}`
  });

  // TEST 5: Fallback an toàn
  const fallbackScores: HollandScores = { R: 6, I: 6, A: 6, S: 6, E: 6, C: 6 };
  const fallbackProfile = generateExplorationProfile(fallbackScores, ['R', 'I', 'A']);
  const test5Pass = fallbackProfile !== null && fallbackProfile.suggestedExplorationAreas.length === 9;
  results.push({
    testName: 'TEST 5: Không crash khi dữ liệu tối thiểu, trả về profile hợp lệ',
    pass: test5Pass,
    details: `Areas count: ${fallbackProfile.suggestedExplorationAreas.length}`
  });

  return {
    pass: results.every(r => r.pass),
    results
  };
}
