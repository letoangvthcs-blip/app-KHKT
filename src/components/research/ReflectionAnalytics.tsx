import React, { useState, useMemo } from 'react';
import { 
  Layers, 
  Search, 
  Eye, 
  Tag, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  FileText,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  ResearchAggregations, 
  ResearchStudentRecord, 
  ResearchMissionReflection,
  QualitativeCode 
} from '../../types/research';
import { ReflectionDetailModal } from './ReflectionDetailModal';
import { QualitativeCodingModal } from './QualitativeCodingModal';
import { getQualitativeCodes, saveQualitativeCode, deleteQualitativeCode } from '../../services/researchDataService';

interface ReflectionAnalyticsProps {
  aggregations: ResearchAggregations;
  students: ResearchStudentRecord[];
}

export const ReflectionAnalytics: React.FC<ReflectionAnalyticsProps> = ({
  aggregations,
  students
}) => {
  const {
    totalBeforeCount,
    totalAfterCount,
    beforeAfterPairCount,
    beforeAfterPairRate,
    totalMissionsCompleted,
    careerReflectionBreakdown
  } = aggregations;

  // Lấy toàn bộ danh sách reflections từ tất cả học sinh
  const allReflections: ResearchMissionReflection[] = useMemo(() => {
    const list: ResearchMissionReflection[] = [];
    students.forEach(s => {
      (s.reflections || []).forEach(r => list.push(r));
    });
    return list;
  }, [students]);

  // Bộ lọc nội bộ cho bảng phản tư định tính
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCareer, setFilterCareer] = useState<string>('all');
  const [filterPairOnly, setFilterPairOnly] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // State quản lý Modals
  const [selectedReflectionForDetail, setSelectedReflectionForDetail] = useState<ResearchMissionReflection | null>(null);
  const [selectedReflectionForCoding, setSelectedReflectionForCoding] = useState<ResearchMissionReflection | null>(null);
  const [qualitativeCodes, setQualitativeCodes] = useState<QualitativeCode[]>(() => getQualitativeCodes());

  const handleSaveCode = (code: QualitativeCode) => {
    saveQualitativeCode(code);
    setQualitativeCodes(getQualitativeCodes());
  };

  const handleDeleteCode = (reflId: string) => {
    deleteQualitativeCode(reflId);
    setQualitativeCodes(getQualitativeCodes());
  };

  // Lọc danh sách phản tư
  const filteredReflections = useMemo(() => {
    return allReflections.filter(r => {
      if (filterCareer !== 'all' && r.careerId !== filterCareer) {
        return false;
      }
      if (filterPairOnly) {
        if (!r.before || !r.before.trim() || !r.after || !r.after.trim()) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const codeMatch = r.studentCode.toLowerCase().includes(q);
        const careerMatch = (r.careerName || r.careerId).toLowerCase().includes(q);
        const beforeMatch = (r.before || '').toLowerCase().includes(q);
        const afterMatch = (r.after || '').toLowerCase().includes(q);
        if (!codeMatch && !careerMatch && !beforeMatch && !afterMatch) return false;
      }
      return true;
    });
  }, [allReflections, filterCareer, filterPairOnly, searchQuery]);

  // Phân trang
  const totalPages = Math.max(1, Math.ceil(filteredReflections.length / pageSize));
  const paginatedReflections = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredReflections.slice(start, start + pageSize);
  }, [filteredReflections, currentPage, pageSize]);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="border-b border-slate-200/80 pb-4">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-600" />
          <span>THAY ĐỔI NHẬN THỨC NGHỀ NGHIỆP (CAREER AWARENESS SHIFT)</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Phân tích định tính sự chuyển biến góc nhìn của học sinh trước và sau trải nghiệm thực tế. 
          Đây là trọng tâm khoa học của đề tài nghiên cứu hướng nghiệp THCS.
        </p>
      </div>

      {/* Cam kết Không AI tự chấm điểm (Section XXV) */}
      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-3 leading-relaxed">
        <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Quy chuẩn đánh giá định tính (Section XXV):</strong> Dashboard tuyệt đối 
          <strong> KHÔNG dùng AI tự tạo điểm số nhận thức (awareness score), điểm phản tư hay chỉ số thay đổi</strong>. 
          Toàn bộ câu trả lời được lưu giữ nguyên văn bản tiếng Việt của học sinh để nhóm nghiên cứu phân tích và mã hóa nội dung thủ công.
        </div>
      </div>

      {/* 4 Thẻ chỉ số phản tư (Section XXIV) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phản Tư Trước</span>
          <div className="text-3xl font-extrabold text-slate-900 font-mono">
            {totalBeforeCount}
          </div>
          <p className="text-[11px] text-slate-400">Ghi nhận suy nghĩ ban đầu</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phản Tư Sau</span>
          <div className="text-3xl font-extrabold text-slate-900 font-mono">
            {totalAfterCount}
          </div>
          <p className="text-[11px] text-slate-400">Ghi nhận điều hiểu khác đi</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Cặp Trước - Sau Đủ</span>
          <div className="text-3xl font-extrabold text-amber-600 font-mono">
            {beforeAfterPairCount}
          </div>
          <p className="text-[11px] text-slate-400">Đủ dữ liệu so sánh trực diện</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Tỷ Lệ Đủ Cặp / Mission</span>
          <div className="text-3xl font-extrabold text-indigo-600 font-mono">
            {Math.round(beforeAfterPairRate * 100)}%
          </div>
          <p className="text-[11px] text-slate-400">{beforeAfterPairCount} cặp / {totalMissionsCompleted} mission</p>
        </div>
      </div>

      {/* BẢNG DỮ LIỆU ĐỊNH TÍNH NGUYÊN BẢN (RAW QUALITATIVE TABLE - Section XXVI & XXVII) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <FileText className="w-4 h-4 text-sky-600" />
              <span>Bảng Trích Lọc Phản Tư Định Tính Nguyên Bản (Qualitative Data Table)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Đọc và mã hóa nhận thức thực tế của học sinh (không hiển thị thông tin định danh cá nhân).
            </p>
          </div>

          <span className="text-xs font-mono text-slate-500">
            Tổng cộng: {filteredReflections.length} bản ghi
          </span>
        </div>

        {/* Thanh công cụ tìm kiếm và lọc trong bảng */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm theo mã HS, nghề hoặc từ khóa phản tư..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={filterCareer}
              onChange={(e) => {
                setFilterCareer(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-700"
            >
              <option value="all">Tất cả nghề</option>
              <option value="career_it_technician">Kỹ thuật viên CNTT</option>
              <option value="career_teacher">Giáo viên</option>
              <option value="career_community_health_worker">Nhân viên y tế cơ sở</option>
              <option value="career_crop_technician">Kỹ thuật viên trồng trọt</option>
              <option value="career_tour_guide">Hướng dẫn viên du lịch</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setFilterPairOnly(!filterPairOnly);
                setCurrentPage(1);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                filterPairOnly
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Chỉ cặp đủ
            </button>
          </div>
        </div>

        {/* Bảng dữ liệu định tính */}
        {paginatedReflections.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px] bg-slate-50/70">
                  <th className="py-3 px-3">Mã HS</th>
                  <th className="py-3 px-3">Nghề</th>
                  <th className="py-3 px-3 w-1/4">Trước Em Nghĩ</th>
                  <th className="py-3 px-3 w-1/4">Sau Em Hiểu Khác Đi</th>
                  <th className="py-3 px-3">Mã Hóa (Codes)</th>
                  <th className="py-3 px-3 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedReflections.map((refl) => {
                  const savedCode = qualitativeCodes.find(c => c.reflectionId === refl.id);

                  return (
                    <tr key={refl.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                        {refl.studentCode}
                      </td>
                      <td className="py-3 px-3 font-medium text-slate-800 whitespace-nowrap">
                        {refl.careerName || refl.careerId}
                      </td>
                      <td className="py-3 px-3 text-slate-600 line-clamp-3">
                        {refl.before ? (
                          `“${refl.before}”`
                        ) : (
                          <span className="text-slate-300 italic">(Khuyết)</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-slate-900 font-medium line-clamp-3">
                        {refl.after ? (
                          `“${refl.after}”`
                        ) : (
                          <span className="text-slate-300 italic">(Khuyết)</span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        {savedCode && savedCode.codes.length > 0 ? (
                          <div className="flex flex-wrap gap-1 max-w-[180px]">
                            {savedCode.codes.slice(0, 2).map((c, i) => (
                              <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 font-medium">
                                {c}
                              </span>
                            ))}
                            {savedCode.codes.length > 2 && (
                              <span className="text-[10px] text-slate-400">
                                +{savedCode.codes.length - 2}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">Chưa mã hóa</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedReflectionForDetail(refl)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
                            title="Xem cặp phản tư chi tiết"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setSelectedReflectionForCoding(refl)}
                            className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold text-[11px] transition-colors flex items-center gap-1"
                            title="Mã hóa định tính thủ công"
                          >
                            <Tag className="w-3 h-3" />
                            <span>Mã hóa</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 rounded-2xl">
            Không tìm thấy bản ghi phản tư nào phù hợp với bộ lọc hiện tại.
          </div>
        )}

        {/* Phân trang (Section XXVII) */}
        {totalPages > 1 && (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              Trang <strong>{currentPage}</strong> / {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Xem Cặp Phản Tư Chi Tiết */}
      <ReflectionDetailModal
        isOpen={Boolean(selectedReflectionForDetail)}
        onClose={() => setSelectedReflectionForDetail(null)}
        reflection={selectedReflectionForDetail}
      />

      {/* Modal Mã Hóa Định Tính Thủ Công */}
      <QualitativeCodingModal
        isOpen={Boolean(selectedReflectionForCoding)}
        onClose={() => setSelectedReflectionForCoding(null)}
        reflection={selectedReflectionForCoding}
        existingCode={qualitativeCodes.find(c => c.reflectionId === selectedReflectionForCoding?.id)}
        onSaveCode={handleSaveCode}
        onDeleteCode={handleDeleteCode}
      />
    </div>
  );
};
