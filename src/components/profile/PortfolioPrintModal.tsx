import React from 'react';
import { 
  Printer, 
  Download, 
  X, 
  CheckCircle2, 
  Clock, 
  User, 
  Calendar, 
  Sparkles, 
  Compass, 
  BookOpen, 
  Layers, 
  HelpCircle,
  ShieldCheck,
  CheckSquare,
  Square
} from 'lucide-react';
import { StudentProfile } from '../../types';
import { HOLLAND_GROUPS } from '../../data/mockData';
import { getCareerById } from '../../data/careers';
import { ACTION_PLAN_CATEGORIES } from '../../services/actionPlanService';

interface PortfolioPrintModalProps {
  profile: StudentProfile | null;
  onClose: () => void;
}

export const PortfolioPrintModal: React.FC<PortfolioPrintModalProps> = ({
  profile,
  onClose
}) => {
  if (!profile) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleExportJson = () => {
    try {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `${profile.studentCode}_ho_so_kham_pha.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (err) {
      console.error('Lỗi xuất file JSON:', err);
    }
  };

  const holland = profile.hollandResult;
  const scores = holland?.scores || { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const topGroups = holland?.topInterestGroups || [];
  const reflections = profile.studentReflections;
  const savedCareers = (profile.savedCareerIds || [])
    .map(id => getCareerById(id))
    .filter((c): c is NonNullable<ReturnType<typeof getCareerById>> => Boolean(c));
  const explorations = profile.careerExplorations || [];
  const actionGoals = profile.actionPlan?.goals || [];
  const completedGoals = actionGoals.filter(g => g.isCompleted).length;
  const totalGoals = actionGoals.length;
  const progressPercent = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white print:static">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-4 max-h-[92vh] print:max-h-none print:shadow-none print:border-none print:m-0 print:w-full">
        
        {/* Modal Toolbar (Ẩn khi in ấn) */}
        <div className="no-print p-4 sm:px-6 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight">
                Phiếu Tổng Kết Hồ Sơ Khám Phá Nghề Nghiệp
              </h2>
              <p className="text-[11px] text-slate-400">
                Xem trước bản in hoặc xuất PDF chuẩn A4 cho học sinh THCS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              title="Tải tệp sao lưu dữ liệu dạng JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xuất file JSON</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In phiếu / Lưu PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer ml-1"
              title="Đóng cửa sổ"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bản in / Printable Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-slate-800 text-xs print:p-2 print:overflow-visible print:space-y-4">
          
          {/* Header chuẩn giáo dục */}
          <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
            <p className="font-semibold text-slate-600 uppercase tracking-widest text-[10px]">
              HOẠT ĐỘNG TRẢI NGHIỆM, HƯỚNG NGHIỆP — CHƯƠNG TRÌNH GDPT 2018
            </p>
            <h1 className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight">
              PHIẾU HỒ SƠ KHÁM PHÁ NGHỀ NGHIỆP & KẾ HOẠCH HÀNH ĐỘNG CÁ NHÂN
            </h1>
            <p className="text-slate-500 text-[11px] italic">
              (Dành cho học sinh Trung học cơ sở — Giai đoạn nhận diện sở thích và mở rộng hiểu biết thế giới nghề nghiệp)
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-[11px] font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <strong>Mã học sinh:</strong>
                <span className="font-mono bg-slate-100 px-2 py-0.5 rounded-md font-bold text-slate-900 border border-slate-300">
                  {profile.studentCode}
                </span>
                <span className="text-[10px] text-slate-400">(Ẩn danh bảo mật)</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <strong>Ngày tạo:</strong>
                <span>{new Date(profile.createdAt).toLocaleDateString('vi-VN')}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <strong>Cập nhật gần nhất:</strong>
                <span>{new Date(profile.updatedAt).toLocaleDateString('vi-VN')}</span>
              </span>
            </div>
          </div>

          {/* Tuyên bố nguyên tắc sư phạm */}
          <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
            <strong>⚠️ LƯU Ý SƯ PHẠM QUAN TRỌNG:</strong> Kết quả khám phá trong phiếu này phản ánh sự quan tâm và trải nghiệm tự nhiên của học sinh tại thời điểm thực hiện. Kết quả mang tính <strong>gợi mở, tham khảo</strong>; hoàn toàn không phải trắc nghiệm IQ/năng lực, không dùng để xếp loại, phân ban bắt buộc hay ấn định nghề nghiệp cố định trong tương lai.
          </div>

          {/* PHẦN 1: TÍN HIỆU SỞ THÍCH HOLLAND (RIASEC) */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-1">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-[10px]">1</span>
              <span>Tín Hiệu Sở Thích Nghề Nghiệp Theo Mô Hình Holland (RIASEC)</span>
            </h3>

            {holland ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                  {(['R', 'I', 'A', 'S', 'E', 'C'] as const).map(code => {
                    const info = HOLLAND_GROUPS[code];
                    const isTop = topGroups.includes(code);
                    return (
                      <div 
                        key={code} 
                        className={`p-2.5 rounded-xl border text-center ${
                          isTop 
                            ? 'bg-sky-50/70 border-sky-300 font-semibold' 
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <div className="text-[10px] uppercase text-slate-500 font-bold">{code}</div>
                        <div className="font-extrabold text-xs text-slate-900 truncate">{info.name}</div>
                        <div className="font-mono text-sm font-black mt-0.5 text-sky-700">
                          {scores[code] ?? 0}<span className="text-[10px] text-slate-400 font-normal">/30</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                  <div className="font-bold text-slate-900 mb-1">
                    Nhóm sở thích nổi trội hiện tại: {topGroups.map(g => `${g} - ${HOLLAND_GROUPS[g]?.name}`).join(' | ')}
                  </div>
                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    Học sinh có xu hướng hứng thú với các hoạt động tương tác, nghiên cứu hoặc vận dụng kỹ năng thực hành tương ứng. Đây là cơ sở tốt để ưu tiên tìm hiểu các môn học và ngành nghề thuộc các nhóm này.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-slate-500 italic p-3 bg-slate-50 rounded-xl">
                Chưa hoàn thành bài trắc nghiệm sở thích RIASEC.
              </p>
            )}
          </div>

          {/* PHẦN 2: LĨNH VỰC QUAN TÂM & PHẢN TƯ CÁ NHÂN */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-1">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-[10px]">2</span>
              <span>Lĩnh Vực Tự Chọn Muốn Khám Phá & Cảm Nhận Bản Thân</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                <span className="font-bold text-slate-800 block text-[11px]">
                  Lĩnh vực học sinh tự chọn quan tâm:
                </span>
                {reflections?.wantToExplore && reflections.wantToExplore.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {reflections.wantToExplore.map(item => (
                      <span key={item} className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded-md text-[11px] font-semibold">
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-500 italic text-[11px]">Chưa chọn lĩnh vực cụ thể</span>
                )}
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                <span className="font-bold text-slate-800 block text-[11px]">
                  Điều thấy thú vị & bất ngờ qua kết quả:
                </span>
                <p className="text-slate-700 text-[11px] leading-relaxed italic">
                  "{reflections?.interestingResult || reflections?.surprisingResult || 'Em thấy kết quả phản ánh khá đúng những môn học và hoạt động em thích trên lớp.'}"
                </p>
              </div>
            </div>
          </div>

          {/* PHẦN 3: NHẬT KÝ NGHỀ NGHIỆP & TRẢI NGHIỆM MÔ PHỎNG */}
          <div className="space-y-2.5">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-1">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-[10px]">3</span>
              <span>Nghề Nghiệp Đã Lưu & Trải Nghiệm Nhiệm Vụ Mô Phỏng</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                <span className="font-bold text-slate-800 block text-[11px] mb-1.5">
                  Nghề đã lưu để tìm hiểu thêm ({savedCareers.length}):
                </span>
                {savedCareers.length > 0 ? (
                  <ul className="list-disc list-inside space-y-1 text-slate-700 text-[11px]">
                    {savedCareers.map(c => (
                      <li key={c.id}>
                        <strong className="text-slate-900">{c.name}</strong> 
                        <span className="text-slate-500 text-[10px]"> ({c.relatedRIASEC.join(', ')})</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500 italic text-[11px]">Chưa lưu nghề nào trong Thư viện.</p>
                )}
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                <span className="font-bold text-slate-800 block text-[11px] mb-1.5">
                  Nhiệm vụ mô phỏng đã hoàn thành ({explorations.length}):
                </span>
                {explorations.length > 0 ? (
                  <ul className="space-y-1.5 text-slate-700 text-[11px]">
                    {explorations.map((exp, i) => (
                      <li key={i} className="flex items-center justify-between border-b border-slate-200/60 pb-1">
                        <span className="font-semibold text-slate-900">{exp.careerName}</span>
                        <span className="text-[10px] text-sky-700 font-bold bg-sky-50 px-2 py-0.5 rounded-md">
                          Mức độ muốn tìm hiểu: {exp.selfReportedInterest || 4}/5 sao
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500 italic text-[11px]">Chưa tham gia nhiệm vụ mô phỏng nào.</p>
                )}
              </div>
            </div>
          </div>

          {/* PHẦN 4: KẾ HOẠCH HÀNH ĐỘNG CÁ NHÂN 2 TUẦN TỚI */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1">
              <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-[10px]">4</span>
                <span>Kế Hoạch Hành Động Học Tập & Tìm Hiểu 2 Tuần Tới</span>
              </h3>
              <span className="text-[11px] font-bold text-slate-600">
                Tiến độ: {completedGoals}/{totalGoals} ({progressPercent}%)
              </span>
            </div>

            {actionGoals.length > 0 ? (
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2 w-10 text-center">TT</th>
                      <th className="p-2">Mục tiêu & Việc cụ thể cần làm</th>
                      <th className="p-2 w-28">Hình thức</th>
                      <th className="p-2 w-28">Thời gian</th>
                      <th className="p-2 w-24 text-center">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {actionGoals.map((g, idx) => {
                      const cat = ACTION_PLAN_CATEGORIES[g.category];
                      return (
                        <tr key={g.id} className={g.isCompleted ? 'bg-slate-50/60' : 'bg-white'}>
                          <td className="p-2 text-center font-bold text-slate-400">{idx + 1}</td>
                          <td className="p-2">
                            <div className={`font-bold ${g.isCompleted ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                              {g.title}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{g.description}</div>
                          </td>
                          <td className="p-2">
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700">
                              {cat?.label || g.category}
                            </span>
                          </td>
                          <td className="p-2 text-slate-600">{g.timeframe}</td>
                          <td className="p-2 text-center font-bold">
                            {g.isCompleted ? (
                              <span className="text-emerald-700 inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Đã làm
                              </span>
                            ) : (
                              <span className="text-amber-700">Đang thực hiện</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-slate-500 italic p-3 bg-slate-50 rounded-xl">
                Chưa thiết lập mục tiêu trong Kế hoạch hành động.
              </p>
            )}

            {profile.actionPlan?.personalNotes && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px]">
                <strong className="text-slate-900 block mb-0.5">Ghi chú suy ngẫm của học sinh:</strong>
                <p className="text-slate-700 italic">"{profile.actionPlan.personalNotes}"</p>
              </div>
            )}
          </div>

          {/* PHẦN 5: GÓC ĐỐI THOẠI & CHỮ KÝ XÁC NHẬN */}
          <div className="pt-4 border-t-2 border-slate-200 space-y-4">
            <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white inline-flex items-center justify-center text-[10px]">5</span>
              <span>Góc Chia Sẻ & Trao Đổi Ý Kiến (Học Sinh - Phụ Huynh - Thầy Cô)</span>
            </h3>

            <div className="grid grid-cols-3 gap-4 pt-2 text-center">
              <div className="p-3 border border-slate-300 rounded-xl space-y-8 bg-slate-50/30">
                <div>
                  <div className="font-bold text-slate-900">HỌC SINH TỰ XÁC NHẬN</div>
                  <div className="text-[10px] text-slate-500 italic">(Em đã tự mình trải nghiệm và phản tư)</div>
                </div>
                <div className="pt-8 text-[11px] text-slate-600 border-t border-slate-200">
                  Ký và ghi mã: <strong className="font-mono">{profile.studentCode}</strong>
                </div>
              </div>

              <div className="p-3 border border-slate-300 rounded-xl space-y-8 bg-slate-50/30">
                <div>
                  <div className="font-bold text-slate-900">Ý KIẾN PHỤ HUYNH</div>
                  <div className="text-[10px] text-slate-500 italic">(Lắng nghe và động viên con tự tin khám phá)</div>
                </div>
                <div className="pt-8 text-[11px] text-slate-600 border-t border-slate-200">
                  Chữ ký của Cha/Mẹ
                </div>
              </div>

              <div className="p-3 border border-slate-300 rounded-xl space-y-8 bg-slate-50/30">
                <div>
                  <div className="font-bold text-slate-900">GIÁO VIÊN HƯỚNG NGHIỆP / CHỦ NHIỆM</div>
                  <div className="text-[10px] text-slate-500 italic">(Góp ý định hướng môn học và phương pháp)</div>
                </div>
                <div className="pt-8 text-[11px] text-slate-600 border-t border-slate-200">
                  Chữ ký của Thầy/Cô
                </div>
              </div>
            </div>
          </div>

          {/* Footer in ấn */}
          <div className="pt-4 text-center text-[10px] text-slate-400 border-t border-slate-100">
            Ứng dụng Khám Phá Nghề Nghiệp - Trải Nghiệm Để Hiểu Mình • Nền tảng hỗ trợ giáo dục THCS theo chuẩn GDPT 2018
          </div>
        </div>

      </div>
    </div>
  );
};
