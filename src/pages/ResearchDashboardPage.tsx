import React, { useState, useMemo, useEffect } from 'react';
import { 
  Database, 
  BarChart3, 
  ChevronLeft, 
  Layers, 
  Compass, 
  FileCheck, 
  ShieldCheck, 
  AlertTriangle,
  Upload,
  Download,
  RotateCcw,
  Sparkles,
  Info,
  CheckCircle2,
  Trash2,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { AppRoute } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { 
  getResearchDataset, 
  isDemoModeActive, 
  setDemoModeActive, 
  saveImportedDataset, 
  clearImportedDataset 
} from '../services/researchDataService';
import { aggregateResearchData, filterResearchStudents } from '../services/researchAggregationService';
import { validateResearchDataset } from '../services/researchValidationService';
import { ResearchFilterState, ResearchStudentRecord } from '../types/research';

// Các Components con của Research Dashboard
import { KPIGrid } from '../components/research/KPIGrid';
import { HollandAnalytics } from '../components/research/HollandAnalytics';
import { ExplorationAreaAnalytics } from '../components/research/ExplorationAreaAnalytics';
import { MissionAnalytics } from '../components/research/MissionAnalytics';
import { ReflectionAnalytics } from '../components/research/ReflectionAnalytics';
import { ActionPlanAnalytics } from '../components/research/ActionPlanAnalytics';
import { ResearchFilters } from '../components/research/ResearchFilters';
import { DataQualityPanel } from '../components/research/DataQualityPanel';
import { ResearchExportCenter } from '../components/research/ResearchExportCenter';
import { ImportDatasetModal } from '../components/research/ImportDatasetModal';

interface ResearchDashboardPageProps {
  onRouteChange: (route: AppRoute) => void;
}

type ResearchTab = 
  | 'overview' 
  | 'holland' 
  | 'areas' 
  | 'missions' 
  | 'reflections' 
  | 'action_plan' 
  | 'data_management';

export const ResearchDashboardPage: React.FC<ResearchDashboardPageProps> = ({
  onRouteChange
}) => {
  const [activeTab, setActiveTab] = useState<ResearchTab>('overview');
  const [isDemo, setIsDemo] = useState<boolean>(() => isDemoModeActive());
  const [datasetVersionKey, setDatasetVersionKey] = useState<number>(0);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Bộ lọc dữ liệu nghiên cứu (Section XXXVIII)
  const [filters, setFilters] = useState<ResearchFilterState>({});

  // Tải dữ liệu nghiên cứu ẩn danh (Chỉ đọc, không làm biến đổi dữ liệu học sinh)
  const dataset = useMemo(() => {
    return getResearchDataset();
  }, [isDemo, datasetVersionKey]);

  const allStudents = dataset.students;

  // Lọc dữ liệu theo bộ lọc
  const filteredStudents = useMemo(() => {
    return filterResearchStudents(allStudents, filters);
  }, [allStudents, filters]);

  // Tổng hợp chỉ số thống kê mô tả (Section VIII - XXXVII)
  const aggregations = useMemo(() => {
    return aggregateResearchData(allStudents, filters);
  }, [allStudents, filters]);

  // Báo cáo kiểm tra chất lượng dữ liệu (Section LXVII)
  const validationReport = useMemo(() => {
    return validateResearchDataset(allStudents);
  }, [allStudents]);

  const handleResetFilters = () => {
    setFilters({});
  };

  const handleToggleDemoMode = () => {
    const nextState = !isDemo;
    setDemoModeActive(nextState);
    setIsDemo(nextState);
    setDatasetVersionKey(prev => prev + 1);
  };

  const handleConfirmImport = (importedStudents: ResearchStudentRecord[]) => {
    saveImportedDataset(importedStudents);
    setDatasetVersionKey(prev => prev + 1);
  };

  const handleClearImported = () => {
    clearImportedDataset();
    setShowClearConfirm(false);
    setDatasetVersionKey(prev => prev + 1);
  };

  const isFilteredActive = Boolean(
    filters.careerId ||
    filters.missionId ||
    filters.hollandGroup ||
    filters.explorationAreaId ||
    (filters.reflectionCompleteness && filters.reflectionCompleteness !== 'all') ||
    (filters.missionCompleted && filters.missionCompleted !== 'all') ||
    (filters.actionPlanStatus && filters.actionPlanStatus !== 'all') ||
    filters.startDate ||
    filters.endDate ||
    filters.searchQuery
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-4">
      {/* Nút quay lại trang học sinh */}
      <button
        type="button"
        onClick={() => onRouteChange('home')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Quay về trang chủ học sinh</span>
      </button>

      {/* Tuyên bố bắt buộc bảo vệ học sinh */}
      <DisclaimerBanner variant="prominent" />

      {/* HEADER DASHBOARD (Section XCVI) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
              Research Mode • Nhóm Nghiên Cứu KHKT
            </span>

            {dataset.sourceType === 'demo' && (
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                DỮ LIỆU MẪU (DEMO MODE)
              </span>
            )}

            {dataset.sourceType === 'imported' && (
              <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-300">
                Dữ Liệu Đã Nhập Ngoài
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Bảng Điều Khiển Nghiên Cứu Giáo Dục Hướng Nghiệp
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Mô tả sự thay đổi nhận thức nghề nghiệp, mức độ hứng thú tự báo cáo và phân bố sở thích RIASEC 
            ở cấp độ dữ liệu ẩn danh (HS-XXXX).
          </p>
        </div>

        {/* Nút Công cụ Nhanh: Demo Data & Nhập JSON */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={handleToggleDemoMode}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs ${
              isDemo
                ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
            }`}
            title="Bật dữ liệu mẫu độc lập để kiểm thử đầy đủ biểu đồ"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{isDemo ? 'Tắt Dữ Liệu Mẫu' : 'Xem Dữ Liệu Mẫu (Demo)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs"
            title="Nhập dữ liệu JSON từ phòng máy hoặc máy khác"
          >
            <Upload className="w-3.5 h-3.5 text-sky-600" />
            <span>Nhập JSON</span>
          </button>
        </div>
      </div>

      {/* Cam kết Nghiên cứu & Giới hạn Khoa học (Section II, LI, LXXXV) */}
      <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2 text-xs leading-relaxed">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Tuyên Bố Nguyên Tắc Nghiên Cứu Bắt Buộc:</span>
        </div>
        <p className="text-slate-300">
          Dữ liệu trên dashboard phục vụ <strong>mô tả quá trình khám phá nghề nghiệp</strong> của học sinh THCS, 
          tuyệt đối <strong>không dùng để kết luận năng lực, chỉ số IQ hay độ phù hợp nghề nghiệp (career fit)</strong>. 
          Không có bảng xếp hạng học sinh hay dự đoán nghề tương lai.
        </p>
        <div className="text-slate-400 text-[11px] pt-1 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <span>
            Nguồn lưu trữ: {dataset.sourceType === 'demo' ? 'Bộ dữ liệu mô phỏng cố định' : dataset.sourceType === 'imported' ? 'Bộ dữ liệu tệp nhập ngoài' : 'Bộ nhớ trình duyệt kết nối hiện tại (Local Storage)'}
          </span>
          <span className="font-mono">
            Tổng n = {allStudents.length} học sinh
          </span>
        </div>
      </div>

      {/* THANH BỘ LỌC TOÀN CỤC (Section XXXVIII) */}
      <ResearchFilters
        filters={filters}
        onFilterChange={setFilters}
        onResetFilters={handleResetFilters}
      />

      {/* THANH 7 TABS ĐIỀU HƯỚNG (Section LIX) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'overview'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>1. Tổng Quan</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('holland')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'holland'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>2. Holland (RIASEC)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('areas')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'areas'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>3. Lĩnh Vực & Nghề</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('missions')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'missions'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>4. Trải Nghiệm Nghề</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('reflections')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'reflections'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>5. Thay Đổi Nhận Thức</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('action_plan')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'action_plan'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>6. Kế Hoạch 2 Tuần</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('data_management')}
          className={`px-4 py-2.5 rounded-t-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'data_management'
              ? 'bg-white text-indigo-700 border-t-2 border-indigo-600 shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>7. Xuất & Quản Lý Dữ Liệu</span>
        </button>
      </div>

      {/* NỘI DUNG TỪNG TAB */}
      <div>
        {/* TAB 1: TỔNG QUAN (Section LX) */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <KPIGrid aggregations={aggregations} />

            {/* Ghi chú phương pháp nghiên cứu & 5 Câu hỏi nghiên cứu (Section LXXIX & LXXX) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cột 1: Ghi chú phương pháp */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3 text-xs leading-relaxed">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                  <Info className="w-4 h-4 text-sky-600" />
                  <span>Ghi Chú Phương Pháp Luận (Methodology Notes)</span>
                </h3>
                <ul className="space-y-2 text-slate-600 pl-4 list-disc">
                  <li><strong>Holland RIASEC:</strong> Đo lường tín hiệu sở thích cá nhân, không phải năng lực bẩm sinh.</li>
                  <li><strong>Career Missions:</strong> Trải nghiệm tình huống mô phỏng giúp học sinh cảm nhận công việc thực tế.</li>
                  <li><strong>Hứng thú (1-5):</strong> Là chỉ số tự báo cáo tâm lý, không phải độ phù hợp nghề nghiệp.</li>
                  <li><strong>Phản tư trước - sau:</strong> Dữ liệu định tính quan sát sự thay đổi nhận thức, không chấm điểm số.</li>
                </ul>
              </div>

              {/* Cột 2: 5 Câu hỏi nghiên cứu (Research Questions RQ1 - RQ5) */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3 text-xs leading-relaxed">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-indigo-600" />
                  <span>5 Câu Hỏi Nghiên Cứu Then Chốt (Research Questions)</span>
                </h3>
                <ul className="space-y-2 text-slate-600 pl-4 list-disc">
                  <li><strong>RQ1:</strong> Học sinh có thay đổi cách mô tả nghề sau khi làm nhiệm vụ mô phỏng không?</li>
                  <li><strong>RQ2:</strong> Những loại nhiệm vụ nào khơi gợi mức muốn tiếp tục tìm hiểu cao nhất?</li>
                  <li><strong>RQ3:</strong> Lĩnh vực học sinh chủ động chọn có khác biệt so với gợi ý từ hệ thống không?</li>
                  <li><strong>RQ4:</strong> Sau phản tư, học sinh thường lựa chọn bước khám phá tiếp theo nào?</li>
                  <li><strong>RQ5:</strong> Học sinh có xây dựng kế hoạch hành động 2 tuần sau quá trình trải nghiệm không?</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HOLLAND (Section LXI) */}
        {activeTab === 'holland' && (
          <div className="animate-in fade-in duration-200">
            <HollandAnalytics aggregations={aggregations} />
          </div>
        )}

        {/* TAB 3: LĨNH VỰC & NGHÈ (Section LXII) */}
        {activeTab === 'areas' && (
          <div className="animate-in fade-in duration-200">
            <ExplorationAreaAnalytics aggregations={aggregations} />
          </div>
        )}

        {/* TAB 4: TRẢI NGHIỆM NGHÈ (Section LXIII) */}
        {activeTab === 'missions' && (
          <div className="animate-in fade-in duration-200">
            <MissionAnalytics aggregations={aggregations} />
          </div>
        )}

        {/* TAB 5: THAY ĐỔI NHẬN THỨC (Section LXIV - Trọng tâm) */}
        {activeTab === 'reflections' && (
          <div className="animate-in fade-in duration-200">
            <ReflectionAnalytics 
              aggregations={aggregations} 
              students={allStudents} 
            />
          </div>
        )}

        {/* TAB 6: KẾ HOẠCH HÀNH ĐỘNG (Section LXV) */}
        {activeTab === 'action_plan' && (
          <div className="animate-in fade-in duration-200">
            <ActionPlanAnalytics aggregations={aggregations} />
          </div>
        )}

        {/* TAB 7: DỮ LIỆU NGHIÊN CỨU & XUẤT CSV (Section LXVI, LXVII) */}
        {activeTab === 'data_management' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Trung tâm xuất dữ liệu CSV/JSON */}
            <ResearchExportCenter
              allStudents={allStudents}
              filteredStudents={filteredStudents}
              isFilteredActive={isFilteredActive}
            />

            {/* Bảng kiểm tra chất lượng dữ liệu */}
            <DataQualityPanel report={validationReport} />

            {/* Quản lý lưu trữ & Khôi phục (Section XCII & XCIII) */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Database className="w-5 h-5 text-slate-700" />
                    <span>QUẢN LÝ LƯU TRỮ NGUYÊN MẪU (PROTOTYPE STORAGE)</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hỗ trợ xóa bộ dữ liệu nhập ngoài để quay về trạng thái học sinh của máy hiện tại.
                  </p>
                </div>
              </div>

              {dataset.sourceType === 'imported' ? (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>Hệ thống đang hiển thị bộ dữ liệu đã nhập ngoài ({allStudents.length} học sinh).</span>
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(true)}
                    className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs cursor-pointer shadow-xs whitespace-nowrap"
                  >
                    Xóa dữ liệu nhập ngoài, về local
                  </button>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Dữ liệu hiện tại đang đọc từ Local Storage của máy này ({allStudents.length} học sinh). 
                  Để xóa dữ liệu của từng học sinh, vui lòng thao tác qua Hồ sơ học sinh tương ứng.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal Nhập Dataset JSON */}
      <ImportDatasetModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onConfirmImport={handleConfirmImport}
      />

      {/* Hộp thoại xác nhận xóa dữ liệu nhập ngoài */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h4 className="text-base font-extrabold text-slate-900">
                Xác Nhận Xóa Dữ Liệu Nhập Ngoài
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bạn có chắc chắn muốn xóa bộ dữ liệu nghiên cứu đã nhập ngoài và quay về dữ liệu của trình duyệt máy này không?
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>

              <button
                type="button"
                onClick={handleClearImported}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
