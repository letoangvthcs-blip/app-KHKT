import { HollandCategory, HollandQuestion } from '../types';

export interface HollandScaleOption {
  value: 1 | 2 | 3 | 4 | 5;
  label: string;
  description: string;
}

export const HOLLAND_SCALE_OPTIONS: HollandScaleOption[] = [
  { value: 1, label: 'Không hứng thú', description: 'Hoạt động này không thu hút em' },
  { value: 2, label: 'Ít hứng thú', description: 'Em ít khi muốn tham gia' },
  { value: 3, label: 'Chưa chắc', description: 'Em cần thử thêm hoặc chưa rõ' },
  { value: 4, label: 'Khá hứng thú', description: 'Em muốn thử hoặc cảm thấy thích' },
  { value: 5, label: 'Rất hứng thú', description: 'Em rất hào hứng và yêu thích hoạt động này' }
];

/**
 * 36 câu hỏi chuẩn mực dành cho học sinh THCS (lớp 9)
 * Mỗi nhóm RIASEC có đúng 6 câu hỏi (R: 6, I: 6, A: 6, S: 6, E: 6, C: 6).
 * Được sắp xếp theo một thứ tự xáo trộn cố định (Fixed Interleaved Shuffle)
 * để đảm bảo mỗi trang 6 câu đều phân bố đều các nhóm, học sinh không nhìn thấy mã R/I/A/S/E/C.
 */
export const RAW_HOLLAND_QUESTIONS: HollandQuestion[] = [
  // Trang 1 (Câu 1 - 6)
  { id: 'q_r1', group: 'R', text: 'Tìm hiểu cách máy móc hoặc thiết bị hoạt động.', order: 1 },
  { id: 'q_i1', group: 'I', text: 'Tìm nguyên nhân của một hiện tượng em chưa hiểu.', order: 2 },
  { id: 'q_a1', group: 'A', text: 'Thiết kế hình ảnh, poster hoặc sản phẩm trực quan.', order: 3 },
  { id: 'q_s1', group: 'S', text: 'Giải thích bài hoặc hướng dẫn một người khác.', order: 4 },
  { id: 'q_e1', group: 'E', text: 'Trình bày ý tưởng của mình trước một nhóm.', order: 5 },
  { id: 'q_c1', group: 'C', text: 'Sắp xếp dữ liệu hoặc tài liệu theo hệ thống rõ ràng.', order: 6 },

  // Trang 2 (Câu 7 - 12)
  { id: 'q_i2', group: 'I', text: 'Thực hiện một thí nghiệm để kiểm tra một dự đoán.', order: 7 },
  { id: 'q_r2', group: 'R', text: 'Lắp ráp một vật dụng theo hướng dẫn.', order: 8 },
  { id: 'q_s2', group: 'S', text: 'Lắng nghe khi một người cần chia sẻ.', order: 9 },
  { id: 'q_a2', group: 'A', text: 'Viết truyện, thơ, kịch bản hoặc nội dung sáng tạo.', order: 10 },
  { id: 'q_c2', group: 'C', text: 'Lập danh sách và theo dõi công việc cần hoàn thành.', order: 11 },
  { id: 'q_e2', group: 'E', text: 'Thuyết phục mọi người ủng hộ một ý tưởng.', order: 12 },

  // Trang 3 (Câu 13 - 18)
  { id: 'q_a3', group: 'A', text: 'Chụp ảnh, quay video hoặc dựng nội dung truyền thông.', order: 13 },
  { id: 'q_e3', group: 'E', text: 'Tổ chức một hoạt động cho lớp hoặc nhóm.', order: 14 },
  { id: 'q_r3', group: 'R', text: 'Sử dụng dụng cụ để tạo hoặc sửa một sản phẩm đơn giản.', order: 15 },
  { id: 'q_i3', group: 'I', text: 'Tìm kiếm và so sánh thông tin từ nhiều nguồn.', order: 16 },
  { id: 'q_c3', group: 'C', text: 'Nhập hoặc kiểm tra dữ liệu để hạn chế sai sót.', order: 17 },
  { id: 'q_s3', group: 'S', text: 'Tham gia hoạt động hỗ trợ cộng đồng.', order: 18 },

  // Trang 4 (Câu 19 - 24)
  { id: 'q_s4', group: 'S', text: 'Hướng dẫn người khác thực hiện một công việc.', order: 19 },
  { id: 'q_c4', group: 'C', text: 'Lập bảng kế hoạch theo từng bước.', order: 20 },
  { id: 'q_r4', group: 'R', text: 'Tham gia chăm sóc cây trồng hoặc vật nuôi.', order: 21 },
  { id: 'q_e4', group: 'E', text: 'Đề xuất kế hoạch và phân công công việc cho nhóm.', order: 22 },
  { id: 'q_i4', group: 'I', text: 'Giải một vấn đề cần suy nghĩ qua nhiều bước.', order: 23 },
  { id: 'q_a4', group: 'A', text: 'Trang trí hoặc tạo ra một sản phẩm theo ý tưởng riêng.', order: 24 },

  // Trang 5 (Câu 25 - 30)
  { id: 'q_e5', group: 'E', text: 'Giới thiệu một sản phẩm hoặc ý tưởng để người khác quan tâm.', order: 25 },
  { id: 'q_a5', group: 'A', text: 'Biểu diễn âm nhạc, sân khấu hoặc một hình thức nghệ thuật.', order: 26 },
  { id: 'q_i5', group: 'I', text: 'Quan sát dữ liệu và tìm ra quy luật.', order: 27 },
  { id: 'q_s5', group: 'S', text: 'Làm việc cùng mọi người để giải quyết một vấn đề chung.', order: 28 },
  { id: 'q_r5', group: 'R', text: 'Thực hiện một công việc ngoài trời có hoạt động thực hành.', order: 29 },
  { id: 'q_c5', group: 'C', text: 'Phân loại thông tin theo tiêu chí cho trước.', order: 30 },

  // Trang 6 (Câu 31 - 36)
  { id: 'q_c6', group: 'C', text: 'Kiểm tra lại chi tiết trước khi hoàn thành công việc.', order: 31 },
  { id: 'q_s6', group: 'S', text: 'Chia sẻ kiến thức giúp người khác hiểu một vấn đề.', order: 32 },
  { id: 'q_r6', group: 'R', text: 'Tìm và sửa một lỗi đơn giản của thiết bị.', order: 33 },
  { id: 'q_i6', group: 'I', text: 'Đặt câu hỏi “vì sao” và tìm bằng chứng để trả lời.', order: 34 },
  { id: 'q_a6', group: 'A', text: 'Nghĩ ra nhiều cách mới để thể hiện một ý tưởng.', order: 35 },
  { id: 'q_e6', group: 'E', text: 'Chủ động đưa ra quyết định khi nhóm cần lựa chọn.', order: 36 }
];

export interface HollandGroupDetail {
  code: HollandCategory;
  vietnameseTitle: string; // Tên tiếng Việt chuẩn mực
  shortDescription: string;
  activitiesDescription: string; // "Nhóm này gồm những hoạt động như..."
  explorationAdvice: string; // "Em có thể tiếp tục khám phá bằng..."
  colorGradient: string;
  barColor: string;
}

/**
 * Mô tả 6 nhóm theo chuẩn mực mục XVII:
 * Tuyệt đối KHÔNG dùng: "Người thuộc nhóm này thường...", "người nghệ sĩ", "người lãnh đạo"...
 * Chỉ mô tả hoạt động khách quan và gợi ý trải nghiệm.
 */
export const HOLLAND_GROUPS_DETAIL: Record<HollandCategory, HollandGroupDetail> = {
  R: {
    code: 'R',
    vietnameseTitle: 'Thực hành – Kỹ thuật',
    shortDescription: 'Nhóm các hoạt động thao tác thực tế, công cụ, kỹ thuật và không gian tự nhiên.',
    activitiesDescription: 'Nhóm này gồm những hoạt động như làm việc với máy móc, dụng cụ, lắp ráp đồ dùng, chăm sóc cây trồng, vật nuôi hoặc các công việc ngoài trời có tính thực hành trực tiếp.',
    explorationAdvice: 'Em có thể tiếp tục khám phá bằng cách tham gia các câu lạc bộ STEM, thực hành sửa chữa đồ dùng đơn giản trong nhà hoặc tham quan các mô hình nông nghiệp sinh thái.',
    colorGradient: 'from-amber-500 to-orange-600',
    barColor: '#ea580c'
  },
  I: {
    code: 'I',
    vietnameseTitle: 'Nghiên cứu – Khám phá',
    shortDescription: 'Nhóm các hoạt động tìm tòi bản chất, làm thí nghiệm và tư duy logic khoa học.',
    activitiesDescription: 'Nhóm này gồm những hoạt động như tìm hiểu nguyên nhân các hiện tượng tự nhiên, làm thí nghiệm, phân tích dữ liệu, giải quyết vấn đề nhiều bước và tìm kiếm câu trả lời dựa trên bằng chứng.',
    explorationAdvice: 'Em có thể tiếp tục khám phá bằng việc đọc các tạp chí khoa học tuổi thiếu niên, thử làm các thí nghiệm hóa - sinh an toàn hoặc tìm hiểu nguyên lý lập trình máy tính.',
    colorGradient: 'from-blue-600 to-cyan-600',
    barColor: '#0284c7'
  },
  A: {
    code: 'A',
    vietnameseTitle: 'Sáng tạo – Nghệ thuật',
    shortDescription: 'Nhóm các hoạt động thể hiện cảm xúc, ý tưởng độc đáo qua hình ảnh, ngôn từ và âm nhạc.',
    activitiesDescription: 'Nhóm này gồm những hoạt động như thiết kế đồ họa, vẽ minh họa, viết truyện, làm thơ, quay dựng video ngắn, trang trí không gian hoặc thể hiện nghệ thuật biểu diễn.',
    explorationAdvice: 'Em có thể tiếp tục khám phá bằng cách thử sáng tạo một cuốn tập san của lớp, học cách dựng video chia sẻ kiến thức hoặc tham gia các hoạt động mỹ thuật, văn nghệ trường.',
    colorGradient: 'from-purple-500 to-pink-600',
    barColor: '#9333ea'
  },
  S: {
    code: 'S',
    vietnameseTitle: 'Xã hội – Hỗ trợ',
    shortDescription: 'Nhóm các hoạt động làm việc với con người, chia sẻ, giúp đỡ và kết nối cộng đồng.',
    activitiesDescription: 'Nhóm này gồm những hoạt động như giảng giải bài học cho bạn, lắng nghe tâm sự, chăm sóc người khác, tổ chức các hoạt động thiện nguyện và phối hợp cùng mọi người giải quyết vấn đề.',
    explorationAdvice: 'Em có thể tiếp tục khám phá bằng việc làm tình nguyện viên các sự kiện trường học, tham gia nhóm bạn cùng tiến hoặc trải nghiệm các hoạt động sơ cấp cứu cơ bản.',
    colorGradient: 'from-emerald-500 to-teal-600',
    barColor: '#059669'
  },
  E: {
    code: 'E',
    vietnameseTitle: 'Quản lý – Thuyết phục',
    shortDescription: 'Nhóm các hoạt động dẫn dắt đội ngũ, thuyết trình ý tưởng và khởi xướng kế hoạch.',
    activitiesDescription: 'Nhóm này gồm những hoạt động như thuyết trình trước tập thể, thuyết phục người khác đồng thuận, đề xuất phương án, phân công nhiệm vụ và chủ động đưa ra lựa chọn trong nhóm.',
    explorationAdvice: 'Em có thể tiếp tục khám phá bằng cách đăng ký làm nhóm trưởng một dự án học tập, tham gia tranh biện học đường hoặc tham gia ban tổ chức hội trại trường.',
    colorGradient: 'from-rose-500 to-red-600',
    barColor: '#e11d48'
  },
  C: {
    code: 'C',
    vietnameseTitle: 'Tổ chức – Nghiệp vụ',
    shortDescription: 'Nhóm các hoạt động có quy trình bài bản, quản lý thông tin ngăn nắp và cẩn trọng.',
    activitiesDescription: 'Nhóm này gồm những hoạt động như phân loại tài liệu, lập danh sách theo dõi công việc, nhập và kiểm tra dữ liệu, xây dựng kế hoạch theo từng bước và rà soát chi tiết.',
    explorationAdvice: 'Em có thể tiếp tục khám phá bằng việc lập sổ tay theo dõi kế hoạch học tập cá nhân, hỗ trợ thủ thư sắp xếp sách trong thư viện hoặc quản lý thu chi sự kiện lớp.',
    colorGradient: 'from-slate-600 to-indigo-700',
    barColor: '#475569'
  }
};
