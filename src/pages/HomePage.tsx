import React from 'react';
import { 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  Activity, 
  User, 
  Layers, 
  ChevronRight,
  HelpCircle,
  Lightbulb,
  FileText
} from 'lucide-react';
import { AppRoute } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';

interface HomePageProps {
  onRouteChange: (route: AppRoute) => void;
  studentCode: string | null;
  onOpenCodeModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onRouteChange,
  studentCode,
  onOpenCodeModal
}) => {
  const steps = [
    {
      step: '01',
      title: 'Khám phá bản thân',
      desc: 'Tìm hiểu 6 nhóm sở thích nghề nghiệp Holland (RIASEC) qua các câu hỏi hoạt động thực tế.',
      icon: Activity,
      actionRoute: 'self-discovery' as AppRoute,
      badge: 'Bước khởi đầu'
    },
    {
      step: '02',
      title: 'Gợi ý nhóm nghề ban đầu',
      desc: 'Hệ thống xác định các nhóm sở thích nổi bật hiện tại để em có định hướng bắt đầu tìm hiểu.',
      icon: Layers,
      actionRoute: 'careers' as AppRoute,
      badge: 'Tín hiệu khám phá'
    },
    {
      step: '03',
      title: 'Trải nghiệm nghề mô phỏng',
      desc: 'Thử đặt mình vào vai trò của nghề qua các tình huống thực tế (Career Missions) để cảm nhận.',
      icon: BookOpen,
      actionRoute: 'missions' as AppRoute,
      badge: 'Thực hành thử'
    },
    {
      step: '04',
      title: 'Nhìn lại & Phản tư',
      desc: 'Ghi lại điều em nhận ra trước và sau nhiệm vụ, tự đánh giá mức độ hứng thú muốn khám phá thêm.',
      icon: Sparkles,
      actionRoute: 'assistant' as AppRoute,
      badge: 'Hiểu bản thân'
    },
    {
      step: '05',
      title: 'Lập kế hoạch hành động',
      desc: 'Xây dựng các mục tiêu nhỏ trong 2 tuần: xem video nghề, trò chuyện cùng người lớn, tìm hiểu môn học.',
      icon: User,
      actionRoute: 'profile' as AppRoute,
      badge: 'Hành động cụ thể'
    }
  ];

  const handleStart = () => {
    if (!studentCode) {
      onRouteChange('onboarding');
    } else {
      onRouteChange('self-discovery');
    }
  };

  const scrollToSteps = () => {
    const el = document.getElementById('journey-steps');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* HERO SECTION */}
      <section className="relative pt-6 sm:pt-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          <div className="flex justify-center">
            <DisclaimerBanner variant="subtle" />
          </div>

          <div className="space-y-3">
            <span className="inline-block text-xs uppercase tracking-widest font-extrabold text-sky-700 bg-sky-100/80 px-3.5 py-1 rounded-full">
              Dành cho học sinh THCS • Lớp 9
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              KHÁM PHÁ NGHỀ NGHIỆP
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-teal-600 to-indigo-600 mt-1">
                Trải nghiệm để hiểu mình
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            “Không cần quyết định nghề nghiệp ngay hôm nay. Hãy bắt đầu bằng việc hiểu mình, trải nghiệm và đặt những câu hỏi đúng.”
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={handleStart}
              className="w-full sm:w-auto px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white rounded-2xl font-bold text-base transition-all shadow-lg shadow-sky-600/25 flex items-center justify-center gap-2.5 group cursor-pointer"
            >
              <span>BẮT ĐẦU KHÁM PHÁ</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={scrollToSteps}
              className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-2xl font-semibold text-base transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <span>XEM CÁCH HOẠT ĐỘNG</span>
            </button>
          </div>

          {/* Student Code status indicator */}
          <div className="pt-2">
            {studentCode ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Em đang sử dụng mã ẩn danh: <strong>{studentCode}</strong></span>
              </div>
            ) : (
              <button
                onClick={onOpenCodeModal}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-sky-700 font-medium underline underline-offset-4"
              >
                <ShieldCheck className="w-4 h-4 text-sky-600 inline" />
                <span>Em đã từng tham gia? Bấm vào đây để nhập lại mã HS-XXXX cũ</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* TRIẾT LÝ & SO SÁNH */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-rose-50/70 to-orange-50/70 rounded-3xl p-6 sm:p-8 border border-rose-100 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
              <span>✕ Ứng dụng KHÔNG làm điều này</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Không trả lời câu hỏi: “Em nên làm nghề gì?”
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold shrink-0">✕</span>
                <span>Không đưa ra con số “Phù hợp 92% với nghề kỹ sư”.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold shrink-0">✕</span>
                <span>Không dự đoán tương lai hay phán đoán trí thông minh.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold shrink-0">✕</span>
                <span>Không tuyển chọn hay áp đặt con đường duy nhất.</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-sky-50/80 to-teal-50/80 rounded-3xl p-6 sm:p-8 border border-sky-100 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
              <span>✓ Ứng dụng ĐỒNG HÀNH cùng em</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Giúp em trả lời: “Em nên tiếp tục khám phá nhóm nghề nào?”
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold shrink-0">✓</span>
                <span>Gợi ý nhóm nghề nổi bật ban đầu dựa trên sở thích hiện tại.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold shrink-0">✓</span>
                <span>Cho em trải nghiệm mô phỏng để tự cảm nhận và thay đổi suy nghĩ.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-600 font-bold shrink-0">✓</span>
                <span>Khuyến khích em trao đổi cùng thầy cô và gia đình để quyết định.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* HÀNH TRÌNH 5 BƯỚC */}
      <section id="journey-steps" className="max-w-6xl mx-auto px-4 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-sky-700">
            Quy trình tương tác
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Hành trình 5 bước khám phá
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
            Vận hành theo chu trình: Khám phá bản thân → Gợi ý ban đầu → Trải nghiệm → Phản tư → Lập kế hoạch
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.step}
                onClick={() => onRouteChange(item.actionRoute)}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-sky-300 hover:shadow-lg transition-all group flex flex-col justify-between cursor-pointer relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-slate-300 group-hover:text-sky-600 transition-colors font-mono">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 group-hover:bg-sky-50 group-hover:text-sky-700">
                      {item.badge}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-sky-500 group-hover:text-white text-slate-700 flex items-center justify-center mb-3 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h4 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-sky-600 group-hover:text-sky-700">
                  <span>Khám phá ngay</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 KHỐI CHỨC NĂNG CỐT LÕI */}
      <section className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            Kiến trúc 4 khối chức năng
          </h3>
          <p className="text-sm text-slate-500">
            Được thiết kế khoa học, tách bạch giữa thuật toán, trải nghiệm và trợ lý gợi mở
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              K1
            </div>
            <h4 className="font-bold text-slate-900">1. Khám phá bản thân</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Trắc nghiệm Holland RIASEC tất định: R, I, A, S, E, C. Thuật toán cố định, AI không can thiệp vào điểm số.
            </p>
            <button
              onClick={() => onRouteChange('self-discovery')}
              className="text-xs font-bold text-sky-600 hover:text-sky-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Xem bài trắc nghiệm</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
              K2
            </div>
            <h4 className="font-bold text-slate-900">2. Trợ lý AI Khám phá</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Giải thích kết quả, đặt câu hỏi phản tư, hỗ trợ học sinh so sánh trải nghiệm và lập kế hoạch. Không phán đoán thay em.
            </p>
            <button
              onClick={() => onRouteChange('assistant')}
              className="text-xs font-bold text-sky-600 hover:text-sky-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Trò chuyện cùng AI</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              K3
            </div>
            <h4 className="font-bold text-slate-900">3. Trải nghiệm nghề</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Career Missions mô phỏng các tình huống thực tế: Giáo viên, Y tế cơ sở, Nông nghiệp sạch, CNTT, Du lịch.
            </p>
            <button
              onClick={() => onRouteChange('missions')}
              className="text-xs font-bold text-sky-600 hover:text-sky-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Thử nhiệm vụ mô phỏng</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              K4
            </div>
            <h4 className="font-bold text-slate-900">4. Hồ sơ & Kế hoạch</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Hồ sơ tổng hợp hành trình của em: những điều nhận ra, nhật ký trải nghiệm và kế hoạch hành động trong 2 tuần.
            </p>
            <button
              onClick={() => onRouteChange('profile')}
              className="text-xs font-bold text-sky-600 hover:text-sky-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Xem hồ sơ của em</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>

      {/* CAM KẾT VÀ NGUYÊN TẮC AN TOÀN */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-slate-100/80 rounded-3xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Quyền riêng tư & Bảo vệ học sinh</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 leading-relaxed">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200/60">
              <strong className="text-slate-800 block mb-1">Ẩn danh 100%</strong>
              Chỉ sử dụng mã HS-XXXX, không thu thập họ tên, ngày sinh, số điện thoại, địa chỉ hay trường lớp.
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-slate-200/60">
              <strong className="text-slate-800 block mb-1">Quyền xóa dữ liệu bất kỳ lúc nào</strong>
              Học sinh có toàn quyền xóa toàn bộ hồ sơ của mình trên thiết bị chỉ với một lần nhấn xác nhận.
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-slate-200/60">
              <strong className="text-slate-800 block mb-1">Quyền thay đổi ý kiến</strong>
              Việc thay đổi sở thích hoặc đánh giá sau mỗi lần trải nghiệm là hoàn toàn bình thường và được khuyến khích.
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-slate-200/60">
              <strong className="text-slate-800 block mb-1">Tôn trọng quyền tự chủ</strong>
              Học sinh tự do lựa chọn bất kỳ nghề nào để khám phá, không bắt buộc theo đúng nhóm nghề AI đề xuất.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
