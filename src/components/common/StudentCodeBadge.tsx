import React, { useState } from 'react';
import { User, ShieldCheck, RefreshCw, Trash2 } from 'lucide-react';
import { deleteStudentData } from '../../services/storageService';

interface StudentCodeBadgeProps {
  studentCode: string;
  onChangeCodeClick: () => void;
  onCodeDeleted: () => void;
}

export const StudentCodeBadge: React.FC<StudentCodeBadgeProps> = ({
  studentCode,
  onChangeCodeClick,
  onCodeDeleted
}) => {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const handleDelete = () => {
    deleteStudentData(studentCode);
    setShowConfirmDelete(false);
    onCodeDeleted();
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          onClick={onChangeCodeClick}
          title="Mã định danh ẩn danh của em"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 transition-colors text-xs font-semibold"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <User className="w-3.5 h-3.5 text-sky-600" />
          <span>{studentCode}</span>
        </button>

        <button
          onClick={() => setShowConfirmDelete(true)}
          title="Xóa dữ liệu của mã này trên thiết bị"
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          aria-label="Xóa dữ liệu của em"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Modal xác nhận xóa an toàn */}
      {showConfirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            
            <h3 className="text-lg font-bold text-slate-900">
              Xác nhận xóa dữ liệu khám phá?
            </h3>
            
            <div className="mt-3 text-sm text-slate-600 space-y-2">
              <p>
                Toàn bộ dữ liệu của mã <strong className="text-slate-800">{studentCode}</strong> trên thiết bị này sẽ bị xóa vĩnh viễn, bao gồm:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-500">
                <li>Kết quả trắc nghiệm sở thích Holland (nếu có)</li>
                <li>Lịch sử trải nghiệm các nhiệm vụ nghề (Career Missions)</li>
                <li>Nội dung phản tư trước và sau nhiệm vụ</li>
                <li>Kế hoạch hành động cá nhân</li>
              </ul>
              <p className="text-xs text-slate-500 italic mt-2">
                Hệ thống không lưu trữ bất kỳ thông tin cá nhân nào của em.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmDelete(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors shadow-xs"
              >
                Xác nhận xóa dữ liệu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
