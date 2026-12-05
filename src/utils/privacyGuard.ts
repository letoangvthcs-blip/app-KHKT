/**
 * SIMPLE CLIENT-SIDE PERSONAL-DATA GUARD (Mục XXVIII)
 * 
 * Heuristic nhẹ nhàng phát hiện email hoặc dãy số điện thoại Việt Nam.
 * Tuyệt đối không gửi dữ liệu đi đâu.
 * Giúp nhắc nhở học sinh không vô tình nhập thông tin cá nhân nhận dạng.
 */

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
// Số điện thoại Việt Nam (10 số, bắt đầu bằng 03, 05, 07, 08, 09 hoặc +84) hoặc chuỗi số liên tục dạng điện thoại
const PHONE_REGEX = /(?:(?:\+84|0)[35789][0-9]{8})|(?:\b0[1-9][0-9]{8,9}\b)|(?:\b[0-9]{4}[.\s-][0-9]{3}[.\s-][0-9]{3}\b)/;

export interface PersonalDataCheckResult {
  hasPersonalInfo: boolean;
  warningMessage?: string;
}

export function detectPersonalInfo(text: string): PersonalDataCheckResult {
  if (!text || text.trim().length === 0) {
    return { hasPersonalInfo: false };
  }

  if (EMAIL_REGEX.test(text)) {
    return {
      hasPersonalInfo: true,
      warningMessage: 'Có vẻ nội dung này chứa địa chỉ email. Em hãy xóa thông tin nhận dạng trước khi lưu nhé.'
    };
  }

  if (PHONE_REGEX.test(text)) {
    return {
      hasPersonalInfo: true,
      warningMessage: 'Có vẻ nội dung này chứa số điện thoại. Em hãy xóa thông tin nhận dạng trước khi lưu nhé.'
    };
  }

  return { hasPersonalInfo: false };
}
