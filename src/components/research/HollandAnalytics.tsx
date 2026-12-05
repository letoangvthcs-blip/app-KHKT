import React, { useState } from 'react';
import { BarChart3, HelpCircle, Layers, Sparkles, Table as TableIcon } from 'lucide-react';
import { HollandCategory } from '../../types';
import { ResearchAggregations } from '../../types/research';

interface HollandAnalyticsProps {
  aggregations: ResearchAggregations;
}

const HOLLAND_META: Record<HollandCategory, { name: string; desc: string; color: string; bgColor: string }> = {
  R: {
    name: 'Realistic (Kỹ thuật / Thực hành)',
    desc: 'Thích làm việc với công cụ, thiết bị, cây cối, máy móc hoặc hoạt động ngoài trời',
    color: 'bg-amber-500',
    bgColor: 'bg-amber-50 text-amber-900 border-amber-200'
  },
  I: {
    name: 'Investigative (Nghiên cứu / Khám phá)',
    desc: 'Thích quan sát, tìm hiểu nguyên nhân, tư duy phân tích và giải quyết vấn đề logic',
    color: 'bg-sky-500',
    bgColor: 'bg-sky-50 text-sky-900 border-sky-200'
  },
  A: {
    name: 'Artistic (Nghệ thuật / Sáng tạo)',
    desc: 'Thích biểu đạt cảm xúc, thiết kế hình ảnh, âm nhạc, sáng tác và ý tưởng mới lạ',
    color: 'bg-rose-500',
    bgColor: 'bg-rose-50 text-rose-900 border-rose-200'
  },
  S: {
    name: 'Social (Xã hội / Hỗ trợ)',
    desc: 'Thích giúp đỡ, chia sẻ, chăm sóc, lắng nghe và hướng dẫn người khác',
    color: 'bg-emerald-500',
    bgColor: 'bg-emerald-50 text-emerald-900 border-emerald-200'
  },
  E: {
    name: 'Enterprising (Quản lý / Thuyết phục)',
    desc: 'Thích dẫn dắt nhóm, trình bày ý kiến, tổ chức hoạt động và thuyết phục người nghe',
    color: 'bg-purple-500',
    bgColor: 'bg-purple-50 text-purple-900 border-purple-200'
  },
  C: {
    name: 'Conventional (Nghiệp vụ / Tổ chức)',
    desc: 'Thích sự ngăn nắp, tuần tự, làm việc với số liệu, quy trình và hồ sơ rõ ràng',
    color: 'bg-indigo-500',
    bgColor: 'bg-indigo-50 text-indigo-900 border-indigo-200'
  }
};

export const HollandAnalytics: React.FC<HollandAnalyticsProps> = ({ aggregations }) => {
  const [showTableFallback, setShowTableFallback] = useState(false);

  const {
    hollandCompletedCount,
    riasecFrequency,
    riasecMeanScores,
    riasecMedianScores,
    broadInterestCount,
    broadInterestRate
  } = aggregations;

  const categories: HollandCategory[] = ['R', 'I', 'A', 'S', 'E', 'C'];
  const maxFreq = Math.max(...Object.values(riasecFrequency), 1);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <span>PHÂN BỐ NHÓM SỞ THÍCH HOLLAND (RIASEC)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Thống kê mô tả xu hướng xuất hiện trong danh sách nhóm nổi bật và tổng hợp điểm thô của học sinh đã hoàn thành 30 câu hỏi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTableFallback(!showTableFallback)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <TableIcon className="w-3.5 h-3.5" />
            <span>{showTableFallback ? 'Xem biểu đồ trực quan' : 'Xem dạng bảng số liệu'}</span>
          </button>
        </div>
      </div>

      {/* Card: Sở thích hiện khá trải rộng (Section XIII) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1 p-5 rounded-3xl bg-indigo-50/70 border border-indigo-200/80 flex flex-col justify-between space-y-3">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Sở Thích Khá Trải Rộng</span>
            </span>
            <div className="text-3xl font-extrabold text-indigo-950 font-mono mt-2">
              {broadInterestCount} <span className="text-sm font-normal text-slate-500">/ {hollandCompletedCount}</span>
            </div>
            <span className="text-xs font-bold text-indigo-700 font-mono">
              Tỷ lệ: {Math.round(broadInterestRate * 100)}%
            </span>
          </div>

          <div className="pt-2 border-t border-indigo-200/60 text-xs text-indigo-900/80 leading-relaxed space-y-1">
            <p className="font-bold">Định nghĩa & Lưu ý sư phạm:</p>
            <p>
              Số học sinh có chênh lệch điểm cao nhất và thấp nhất &le; 3 (max - min &le; 3). 
              <strong> Tuyệt đối không gọi là “chưa định hướng”</strong>; đây là học sinh có phổ hứng thú rộng và tiềm năng khám phá linh hoạt ở nhiều lĩnh vực.
            </p>
          </div>
        </div>

        {/* Nguyên tắc diễn giải & Xử lý đồng hạng (Section XII, LV) */}
        <div className="md:col-span-2 p-5 rounded-3xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wide">
              <HelpCircle className="w-4 h-4 text-sky-600" />
              <span>Phương Pháp Thống Kê & Xử Lý Đồng Hạng (Tie Handling)</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                <span>
                  <strong>Metric tần suất:</strong> Số lần một nhóm xuất hiện trong mảng <code>topInterestGroups</code> của học sinh.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                <span>
                  <strong>Bảo toàn đồng hạng:</strong> Nếu học sinh có nhiều nhóm bằng điểm nhau ở top đầu (&gt; 3 nhóm), hệ thống tính đúng toàn bộ các nhóm đó thay vì cắt gọt cưỡng bức về 3 nhóm.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                <span>
                  <strong>Không suy luận nghề tốt nhất:</strong> Tuyệt đối không cộng gộp raw scores của học sinh rồi kết luận nhóm nghề “hot” hay “phù hợp nhất”.
                </span>
              </li>
            </ul>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-500 font-mono">
            Mẫu tính: n = {hollandCompletedCount} học sinh hoàn thành • Thang đo điểm thô: 6 – 30 điểm
          </div>
        </div>
      </div>

      {/* BIỂU ĐỒ HOẶC BẢNG DỮ LIỆU RIASEC (Section X & XI) */}
      {!showTableFallback ? (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Tần Suất Xuất Hiện Trong Nhóm Nổi Bật (Top Interest Groups Frequency)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Đếm số lượt mỗi nhóm RIASEC được ghi nhận là nhóm sở thích nổi trội của học sinh.
            </p>
          </div>

          <div className="space-y-4">
            {categories.map((cat) => {
              const count = riasecFrequency[cat] || 0;
              const pct = hollandCompletedCount > 0 ? Math.round((count / hollandCompletedCount) * 100) : 0;
              const barWidth = Math.round((count / maxFreq) * 100);
              const meta = HOLLAND_META[cat];
              const meanScore = riasecMeanScores[cat] || 0;
              const medianScore = riasecMedianScores[cat] || 0;

              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-lg ${meta.color} text-white font-mono font-bold flex items-center justify-center text-xs shrink-0`}>
                        {cat}
                      </span>
                      <span className="font-bold text-slate-800">{meta.name}</span>
                    </div>

                    <div className="flex items-center gap-4 text-slate-500 font-mono text-[11px]">
                      <span>Điểm TB: <strong className="text-slate-800">{meanScore}/30</strong></span>
                      <span>Trung vị: <strong className="text-slate-800">{medianScore}/30</strong></span>
                      <span className="font-bold text-slate-900 text-xs">
                        {count} lượt ({pct}%)
                      </span>
                    </div>
                  </div>

                  {/* Thanh biểu đồ ngang */}
                  <div className="w-full bg-slate-100 rounded-xl h-4 overflow-hidden relative">
                    <div
                      className={`h-full rounded-xl ${meta.color} transition-all duration-500`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bảng tóm tắt mô tả điểm thô (Section XI) */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Tóm Tắt Điểm Thô Mô Tả (Descriptive Raw Score Summary)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
              {categories.map(cat => (
                <div key={cat} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
                  <span className="text-xs font-mono font-bold text-slate-700">Nhóm {cat}</span>
                  <div className="text-base font-extrabold text-slate-900 font-mono">
                    {riasecMeanScores[cat] || 0}
                  </div>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Median: {riasecMedianScores[cat] || 0}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 mt-2 italic">
              * Lưu ý: Đây là số liệu tổng hợp mô tả (thang điểm 6–30), tuyệt đối không hiểu là mức năng lực hay chỉ số trí tuệ của nhóm đối tượng.
            </p>
          </div>
        </div>
      ) : (
        /* Bảng dữ liệu Fallback (Section LVII) */
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3">Mã Nhóm</th>
                <th className="py-3 px-3">Tên Nhóm Holland</th>
                <th className="py-3 px-3 text-right">Số Lượt Nổi Bật</th>
                <th className="py-3 px-3 text-right">Tỷ Lệ / Mẫu Hoàn Thành</th>
                <th className="py-3 px-3 text-right">Điểm TB (Mean / 30)</th>
                <th className="py-3 px-3 text-right">Trung Vị (Median / 30)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.map(cat => {
                const count = riasecFrequency[cat] || 0;
                const pct = hollandCompletedCount > 0 ? Math.round((count / hollandCompletedCount) * 100) : 0;
                const meta = HOLLAND_META[cat];
                return (
                  <tr key={cat} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono font-bold text-slate-900">{cat}</td>
                    <td className="py-3 px-3 font-medium text-slate-800">{meta.name}</td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-indigo-700">{count}</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600">{pct}%</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700">{riasecMeanScores[cat] || 0}</td>
                    <td className="py-3 px-3 text-right font-mono text-slate-700">{riasecMedianScores[cat] || 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
