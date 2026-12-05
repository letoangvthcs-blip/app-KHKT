import React from 'react';
import { 
  Compass, 
  Star, 
  HelpCircle, 
  ArrowRight, 
  Sparkles, 
  Activity, 
  Layers,
  Heart
} from 'lucide-react';
import { ResearchAggregations } from '../../types/research';

interface MissionAnalyticsProps {
  aggregations: ResearchAggregations;
}

const PRIORITY_CAREERS_META: Record<string, { name: string; missionTitle: string; color: string; badgeColor: string }> = {
  career_it_technician: {
    name: 'Kỹ thuật viên CNTT',
    missionTitle: 'Xử lý sự cố mạng & Thiết lập thiết bị học tập số',
    color: 'bg-sky-500',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200'
  },
  career_teacher: {
    name: 'Giáo viên',
    missionTitle: 'Thiết kế hoạt động dạy học & Thấu hiểu tâm lý học sinh',
    color: 'bg-indigo-500',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  },
  career_community_health_worker: {
    name: 'Nhân viên y tế cơ sở',
    missionTitle: 'Xử lý sơ cứu ban đầu & Truyền thông chăm sóc sức khỏe',
    color: 'bg-emerald-500',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  career_crop_technician: {
    name: 'Kỹ thuật viên trồng trọt',
    missionTitle: 'Theo dõi sinh trưởng cây trồng & Xử lý sâu bệnh an toàn',
    color: 'bg-amber-500',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  career_tour_guide: {
    name: 'Hướng dẫn viên du lịch',
    missionTitle: 'Thiết kế lịch trình tham quan & Xử lý tình huống tour',
    color: 'bg-purple-500',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
  }
};

const POST_DECISION_META: Record<string, { label: string; desc: string; color: string }> = {
  explore_same_career: {
    label: 'Thử thêm nhiệm vụ cùng nghề',
    desc: 'Học sinh cảm thấy hứng thú và muốn tìm hiểu sâu hơn về nghề này',
    color: 'bg-sky-500'
  },
  explore_same_area_diff_career: {
    label: 'Nghề khác cùng lĩnh vực',
    desc: 'Thích lĩnh vực chung nhưng muốn so sánh với nghề khác trong cùng nhóm',
    color: 'bg-indigo-500'
  },
  explore_different_area: {
    label: 'Chuyển sang lĩnh vực khác',
    desc: 'Muốn mở rộng góc nhìn sang một lĩnh vực hoàn toàn mới',
    color: 'bg-purple-500'
  },
  view_profile: {
    label: 'Xem hồ sơ & Kế hoạch hành động',
    desc: 'Dừng lại để nhìn nhận tổng thể và thiết lập mục tiêu 2 tuần',
    color: 'bg-emerald-500'
  },
  undecided: {
    label: 'Chưa quyết định / Cần suy ngẫm thêm',
    desc: 'Học sinh đang trong trạng thái cân nhắc, tự do quan sát',
    color: 'bg-slate-400'
  }
};

export const MissionAnalytics: React.FC<MissionAnalyticsProps> = ({ aggregations }) => {
  const {
    careerMissionCompletions,
    totalMissionsCompleted,
    missionCompletedStudentCount,
    interestDistribution,
    avgSelfReportedInterest,
    careerInterestBreakdown,
    wantToExploreMoreBreakdown,
    postReflectionDecisionsBreakdown,
    totalStudents
  } = aggregations;

  const priorityCareerIds = Object.keys(PRIORITY_CAREERS_META);
  const maxCareerCompletion = Math.max(...Object.values(careerMissionCompletions), 1);

  // Tổng số lượt đánh giá hứng thú (thang 1-5)
  const totalInterestRatings = Object.values(interestDistribution).reduce((a, b) => a + b, 0);

  // Tổng số lượt quyết định sau phản tư
  const totalDecisions = Object.values(postReflectionDecisionsBreakdown).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="border-b border-slate-200/80 pb-4">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-600" />
          <span>TRẢI NGHIỆM NGHỀ & MỨC HỨNG THÚ TỰ BÁO CÁO</span>
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Theo dõi số lượt thực hành mô phỏng theo 5 nghề ưu tiên, phân bố mức độ muốn tiếp tục tìm hiểu (1-5 sao) và lựa chọn bước khám phá tiếp theo.
        </p>
      </div>

      {/* SECTION XVIII & XIX: SỐ LƯỢT HOÀN THÀNH MISSION THEO 5 NGHÈ ƯU TIÊN */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Số Lượt Hoàn Thành Nhiệm Vụ Mô Phỏng Theo Nghề
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Thống kê lượt học sinh đã đi qua các bước tình huống thực tế của 5 nghề trọng điểm (không dùng thuật ngữ “performance”).
            </p>
          </div>
          <div className="text-xs font-mono text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
            Tổng lượt: <strong className="text-slate-900">{totalMissionsCompleted}</strong> • Số học sinh đã thử: <strong className="text-teal-700">{missionCompletedStudentCount}/{totalStudents}</strong>
          </div>
        </div>

        <div className="space-y-4 pt-1">
          {priorityCareerIds.map(careerId => {
            const count = careerMissionCompletions[careerId] || 0;
            const meta = PRIORITY_CAREERS_META[careerId];
            const pct = totalMissionsCompleted > 0 ? Math.round((count / totalMissionsCompleted) * 100) : 0;
            const barWidth = Math.round((count / maxCareerCompletion) * 100);
            const careerMean = careerInterestBreakdown[careerId]?.mean;

            return (
              <div key={careerId} className="space-y-1.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{meta.name}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${meta.badgeColor}`}>
                        Ưu tiên
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 italic mt-0.5">
                      Nhiệm vụ: {meta.missionTitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono">
                    {careerMean !== null && careerMean !== undefined && (
                      <span className="text-slate-600">
                        Hứng thú TB: <strong className="text-amber-600">{careerMean}/5</strong> ★
                      </span>
                    )}
                    <span className="font-extrabold text-slate-900 font-mono text-sm">
                      {count} lượt ({pct}%)
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-200/80 rounded-lg h-3.5 overflow-hidden">
                  <div
                    className={`h-full ${meta.color} rounded-lg transition-all duration-500`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION XX & XXI: MỨC MUỐN TIẾP TỤC KHÁM PHÁ SAU TRẢI NGHIỆM (DISTRIBUTION 1-5) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" />
              <span>Mức Muốn Tiếp Tục Khám Phá Sau Trải Nghiệm (Tự Báo Cáo 1–5 Sao)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Phân bố cảm xúc hứng thú tự đánh giá của học sinh sau khi trải nghiệm tình huống nghề.
            </p>
          </div>

          {avgSelfReportedInterest !== null && (
            <div className="text-xs text-slate-600 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl font-mono">
              Hứng thú tự báo cáo trung bình: <strong className="text-amber-700 text-sm">{avgSelfReportedInterest} / 5</strong>
            </div>
          )}
        </div>

        {/* Lời nhắc quan trọng (Section XX) */}
        <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-amber-900 leading-relaxed font-medium">
          ★ <strong>Lưu ý nghiên cứu bắt buộc:</strong> Đây là mức độ hứng thú học sinh tự báo cáo tại thời điểm vừa hoàn thành nhiệm vụ, tuyệt đối <strong>không phải là chỉ số phù hợp nghề nghiệp (career fit)</strong> hay dự đoán năng lực tương lai.
        </div>

        {/* Phân bố 1-5 sao (Distribution prioritized over mean) */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Phân bố toàn hệ thống theo thang điểm 1 – 5:
          </h4>

          {[5, 4, 3, 2, 1].map(stars => {
            const count = interestDistribution[stars] || 0;
            const pct = totalInterestRatings > 0 ? Math.round((count / totalInterestRatings) * 100) : 0;
            const barWidth = totalInterestRatings > 0 ? pct : 0;

            const starLabels: Record<number, string> = {
              5: 'Rất muốn tiếp tục tìm hiểu thêm',
              4: 'Muốn tiếp tục tìm hiểu',
              3: 'Bình thường / Chưa chắc chắn',
              2: 'Ít có hứng thú tìm hiểu thêm',
              1: 'Không muốn tìm hiểu thêm về nghề này'
            };

            return (
              <div key={stars} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-amber-600 w-12 flex items-center gap-0.5">
                      {stars} ★
                    </span>
                    <span className="text-slate-700">{starLabels[stars]}</span>
                  </div>

                  <span className="font-mono font-bold text-slate-900 text-xs">
                    {count} lượt ({pct}%)
                  </span>
                </div>

                <div className="w-full bg-slate-100 rounded-lg h-3 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-lg transition-all"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION XXII: NGUYỆN VỌNG KHÁM PHÁ TIẾP THEO (WANT TO EXPLORE MORE) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Nguyện Vọng Khám Phá Tiếp Theo Theo Nghề</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Phân loại 3 mức nguyện vọng học sinh tự chọn khi tìm hiểu nghề (không dùng nhãn “positive/negative”).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
          {priorityCareerIds.map(careerId => {
            const data = wantToExploreMoreBreakdown[careerId] || { exploreMore: 0, unsure: 0, exploreOthers: 0 };
            const meta = PRIORITY_CAREERS_META[careerId];
            const sum = data.exploreMore + data.unsure + data.exploreOthers;

            return (
              <div key={careerId} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="border-b border-slate-200/60 pb-2">
                  <h4 className="text-xs font-bold text-slate-900">{meta.name}</h4>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Tổng ghi nhận: {sum} lượt
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-sky-800">
                    <span>Muốn thử thêm:</span>
                    <span className="font-mono font-bold">{data.exploreMore}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Chưa chắc chắn:</span>
                    <span className="font-mono font-bold">{data.unsure}</span>
                  </div>
                  <div className="flex items-center justify-between text-amber-800">
                    <span>Khám phá nghề khác trước:</span>
                    <span className="font-mono font-bold">{data.exploreOthers}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION XXXIII & XXXIV: BƯỚC KHÁM PHÁ TIẾP THEO (POST REFLECTION DECISION) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-indigo-600" />
            <span>BƯỚC KHÁM PHÁ TIẾP THEO (POST-REFLECTION EXPLORATION DECISIONS)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            <strong>Tên quy chuẩn:</strong> “Bước khám phá tiếp theo” — Tuyệt đối không gọi là “Quyết định nghề”. Thống kê hành vi điều hướng của học sinh sau khi hoàn thành nhiệm vụ mô phỏng.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {Object.entries(POST_DECISION_META).map(([key, meta]) => {
            const count = postReflectionDecisionsBreakdown[key] || 0;
            const pct = totalDecisions > 0 ? Math.round((count / totalDecisions) * 100) : 0;

            return (
              <div key={key} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{meta.label}</span>
                    <p className="text-[11px] text-slate-500">{meta.desc}</p>
                  </div>
                  <span className="font-mono font-bold text-slate-900 text-sm">
                    {count} lượt ({pct}%)
                  </span>
                </div>

                <div className="w-full bg-slate-200/80 rounded-lg h-2.5 overflow-hidden">
                  <div
                    className={`h-full ${meta.color} rounded-lg transition-all`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
