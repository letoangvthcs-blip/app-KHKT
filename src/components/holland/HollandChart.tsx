import React, { useState } from 'react';
import { BarChart3, Radar } from 'lucide-react';
import { HollandCategory, HollandScores } from '../../types';
import { HOLLAND_GROUPS_DETAIL } from '../../data/hollandQuestions';

interface HollandChartProps {
  scores: HollandScores;
}

export const HollandChart: React.FC<HollandChartProps> = ({ scores }) => {
  const [chartType, setChartType] = useState<'bars' | 'radar'>('bars');

  const categories: HollandCategory[] = ['R', 'I', 'A', 'S', 'E', 'C'];
  const maxScore = 30; // 6 câu x 5 điểm
  const minScore = 6;  // 6 câu x 1 điểm

  // Dữ liệu cho Radar SVG
  // 6 góc: 0, 60, 120, 180, 240, 300 độ (đổi sang radians)
  const size = 320;
  const center = size / 2;
  const radius = 105;

  const getCoordinates = (value: number, angleDeg: number) => {
    // scale value từ [0 -> 30] thành [0 -> radius]
    const r = (value / maxScore) * radius;
    const angleRad = ((angleDeg - 90) * Math.PI) / 180;
    const x = center + r * Math.cos(angleRad);
    const y = center + r * Math.sin(angleRad);
    return { x, y };
  };

  const angles = [0, 60, 120, 180, 240, 300];

  const radarPoints = categories
    .map((cat, idx) => {
      const val = scores[cat];
      const { x, y } = getCoordinates(val, angles[idx]);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
      {/* Header & Toggle chuyển loại biểu đồ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Biểu Đồ 6 Nhóm Hoạt Động Nghề Nghiệp
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Điểm thô dựa trên mức hứng thú em tự chọn (tối thiểu 6đ, tối đa 30đ)
          </p>
        </div>

        <div className="flex p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setChartType('bars')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              chartType === 'bars'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Thanh ngang</span>
          </button>

          <button
            type="button"
            onClick={() => setChartType('radar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              chartType === 'radar'
                ? 'bg-white text-sky-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Radar className="w-3.5 h-3.5" />
            <span>Biểu đồ mạng nhện</span>
          </button>
        </div>
      </div>

      {/* DẠNG 1: BIỂU ĐỒ THANH NGANG (HORIZONTAL BARS) */}
      {chartType === 'bars' ? (
        <div className="space-y-4">
          {categories.map((cat) => {
            const detail = HOLLAND_GROUPS_DETAIL[cat];
            const score = scores[cat];
            const percentage = Math.round((score / maxScore) * 100);

            return (
              <div key={cat} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-slate-100 font-bold text-slate-700 flex items-center justify-center font-mono text-xs">
                      {cat}
                    </span>
                    <span className="font-bold text-slate-800">
                      {detail.vietnameseTitle}
                    </span>
                  </div>

                  <div className="font-mono font-bold text-slate-700">
                    <span className="text-sm sm:text-base text-sky-800">{score}</span>
                    <span className="text-xs text-slate-400">/30 điểm</span>
                  </div>
                </div>

                {/* Thanh biểu thị */}
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: detail.barColor
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* DẠNG 2: BIỂU ĐỒ MẠNG NHỆN SVG (RADAR CHART) */
        <div className="flex flex-col items-center justify-center py-2">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[340px] h-auto overflow-visible select-none"
          >
            {/* Các vòng lưới đa giác đồng tâm (6, 12, 18, 24, 30 điểm) */}
            {[6, 12, 18, 24, 30].map((level) => {
              const gridPoints = angles
                .map((angle) => {
                  const { x, y } = getCoordinates(level, angle);
                  return `${x},${y}`;
                })
                .join(' ');
              return (
                <polygon
                  key={level}
                  points={gridPoints}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray={level === 30 ? 'none' : '3,3'}
                />
              );
            })}

            {/* Các trục từ tâm ra ngoài */}
            {angles.map((angle, idx) => {
              const { x, y } = getCoordinates(maxScore, angle);
              return (
                <line
                  key={idx}
                  x1={center}
                  y1={center}
                  x2={x}
                  y2={y}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              );
            })}

            {/* Đa giác dữ liệu điểm số của học sinh */}
            <polygon
              points={radarPoints}
              fill="rgba(14, 165, 233, 0.25)"
              stroke="#0284c7"
              strokeWidth="2.5"
            />

            {/* Các điểm nút (Nodes) */}
            {categories.map((cat, idx) => {
              const val = scores[cat];
              const { x, y } = getCoordinates(val, angles[idx]);
              return (
                <circle
                  key={cat}
                  cx={x}
                  cy={y}
                  r="4.5"
                  fill="#0284c7"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              );
            })}

            {/* Nhãn văn bản 6 đỉnh */}
            {categories.map((cat, idx) => {
              const detail = HOLLAND_GROUPS_DETAIL[cat];
              // Offset thêm một chút để không đè lên hình
              const labelRadius = radius + 24;
              const angleRad = ((angles[idx] - 90) * Math.PI) / 180;
              const lx = center + labelRadius * Math.cos(angleRad);
              const ly = center + labelRadius * Math.sin(angleRad);

              return (
                <g key={cat} className="text-[10px] font-bold">
                  <text
                    x={lx}
                    y={ly - 6}
                    textAnchor="middle"
                    fill="#1e293b"
                    className="font-bold text-[10px]"
                  >
                    {detail.vietnameseTitle.split(' – ')[0]}
                  </text>
                  <text
                    x={lx}
                    y={ly + 8}
                    textAnchor="middle"
                    fill="#0284c7"
                    className="font-mono font-bold text-[9px]"
                  >
                    {scores[cat]}/30đ
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="text-[11px] text-slate-500 text-center mt-4">
            Đỉnh vươn càng xa tâm thể hiện em càng lựa chọn nhiều hoạt động hào hứng ở nhóm đó.
          </p>
        </div>
      )}
    </div>
  );
};
