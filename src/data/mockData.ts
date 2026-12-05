import { HollandGroupInfo, Career, CareerMission } from '../types';
import { CAREERS_DATABASE } from './careers';
import { CAREER_MISSIONS } from './missions';

export const HOLLAND_GROUPS: Record<string, HollandGroupInfo> = {
  R: {
    code: 'R',
    name: 'Thực hành – Kỹ thuật',
    fullName: 'R – Thực hành – Kỹ thuật',
    summary: 'Thao tác với máy móc, công cụ, thực vật, động vật hoặc các hoạt động ngoài trời thực tế.',
    color: 'from-amber-500 to-orange-600',
    keywords: ['Thực hành', 'Công cụ', 'Máy móc', 'Lắp ráp', 'Ngoài trời'],
    typicalActivities: ['Sửa chữa thiết bị gia đình', 'Chăm sóc cây trồng vật nuôi', 'Vận hành dụng cụ cơ khí']
  },
  I: {
    code: 'I',
    name: 'Nghiên cứu – Khám phá',
    fullName: 'I – Nghiên cứu – Khám phá',
    summary: 'Quan sát, tìm hiểu nguyên nhân, làm thí nghiệm, phân tích dữ liệu và tư duy khoa học logic.',
    color: 'from-blue-600 to-cyan-600',
    keywords: ['Nghiên cứu', 'Logic', 'Khoa học', 'Phân tích', 'Tò mò'],
    typicalActivities: ['Làm thí nghiệm hóa - sinh', 'Tìm hiểu hiện tượng tự nhiên', 'Viết mã lập trình thuật toán']
  },
  A: {
    code: 'A',
    name: 'Sáng tạo – Nghệ thuật',
    fullName: 'A – Sáng tạo – Nghệ thuật',
    summary: 'Thể hiện cảm xúc, ý tưởng độc đáo qua hình ảnh, âm thanh, ngôn từ và các hình thức nghệ thuật.',
    color: 'from-purple-500 to-pink-600',
    keywords: ['Sáng tạo', 'Hình ảnh', 'Âm nhạc', 'Thiết kế', 'Cảm xúc'],
    typicalActivities: ['Vẽ minh họa, chụp ảnh', 'Viết truyện, làm video ngắn', 'Thiết kế áp phích tuyên truyền']
  },
  S: {
    code: 'S',
    name: 'Xã hội – Hỗ trợ',
    fullName: 'S – Xã hội – Hỗ trợ',
    summary: 'Làm việc cùng con người, chia sẻ kiến thức, lắng nghe, chăm sóc và giúp đỡ cộng đồng.',
    color: 'from-emerald-500 to-teal-600',
    keywords: ['Giúp đỡ', 'Giảng dạy', 'Chăm sóc', 'Lắng nghe', 'Cộng đồng'],
    typicalActivities: ['Hướng dẫn bạn bè học bài', 'Tham gia hoạt động tình nguyện', 'Chăm sóc người bệnh hoặc trẻ em']
  },
  E: {
    code: 'E',
    name: 'Quản lý – Thuyết phục',
    fullName: 'E – Quản lý – Thuyết phục',
    summary: 'Dẫn dắt đội nhóm, thuyết phục người khác, khởi xướng kế hoạch và tổ chức hoạt động chung.',
    color: 'from-rose-500 to-red-600',
    keywords: ['Lãnh đạo', 'Thuyết trình', 'Khởi xướng', 'Tổ chức', 'Kế hoạch'],
    typicalActivities: ['Tổ chức sự kiện lớp/trường', 'Thuyết trình ý tưởng dự án', 'Điều phối công việc nhóm']
  },
  C: {
    code: 'C',
    name: 'Tổ chức – Nghiệp vụ',
    fullName: 'C – Tổ chức – Nghiệp vụ',
    summary: 'Làm việc theo quy trình rõ ràng, xử lý dữ liệu ngăn nắp, kiểm tra chi tiết và giữ đúng cam kết.',
    color: 'from-slate-600 to-indigo-700',
    keywords: ['Ngăn nắp', 'Quy trình', 'Số liệu', 'Cẩn thận', 'Trật tự'],
    typicalActivities: ['Lập bảng biểu theo dõi chi tiêu', 'Sắp xếp hồ sơ khoa học', 'Kiểm tra lỗi tài liệu']
  }
};

export const SAMPLE_CAREERS: Career[] = CAREERS_DATABASE;

export const SAMPLE_MISSIONS: CareerMission[] = CAREER_MISSIONS;

