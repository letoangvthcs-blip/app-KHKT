import React, { useState } from 'react';
import { Compass, BookOpen, Layers, Sparkles, User, Menu, X, Shield, Activity } from 'lucide-react';
import { AppRoute } from '../../types';
import { StudentCodeBadge } from '../common/StudentCodeBadge';

interface NavbarProps {
  currentRoute: AppRoute;
  onRouteChange: (route: AppRoute) => void;
  studentCode: string | null;
  onOpenCodeModal: () => void;
  onCodeDeleted: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onRouteChange,
  studentCode,
  onOpenCodeModal,
  onCodeDeleted
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { route: 'home' as AppRoute, label: 'Trang chủ', icon: Compass },
    { route: 'self-discovery' as AppRoute, label: 'Khám phá bản thân', icon: Activity },
    { route: 'careers' as AppRoute, label: 'Nhóm nghề', icon: Layers },
    { route: 'missions' as AppRoute, label: 'Trải nghiệm', icon: BookOpen },
    { route: 'assistant' as AppRoute, label: 'Trợ lý AI', icon: Sparkles },
    { route: 'profile' as AppRoute, label: 'Hồ sơ của em', icon: User }
  ];

  const handleNavClick = (route: AppRoute) => {
    onRouteChange(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-teal-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 block leading-tight">
                KHÁM PHÁ NGHỀ NGHIỆP
              </span>
              <span className="text-[11px] font-medium text-sky-700 block leading-tight">
                Trải nghiệm để hiểu mình
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Điều hướng chính">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-sky-50 text-sky-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Code / Actions */}
          <div className="hidden md:flex items-center gap-3">
            {studentCode ? (
              <StudentCodeBadge
                studentCode={studentCode}
                onChangeCodeClick={onOpenCodeModal}
                onCodeDeleted={onCodeDeleted}
              />
            ) : (
              <button
                onClick={onOpenCodeModal}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Tạo / Nhập mã</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {studentCode && (
              <button
                onClick={onOpenCodeModal}
                className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 text-xs font-bold font-mono border border-sky-200"
              >
                {studentCode}
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Mở menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-1 shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => handleNavClick(item.route)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-sky-50 text-sky-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-sky-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            {studentCode ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs text-slate-500">Mã khám phá: <strong className="text-slate-800">{studentCode}</strong></span>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenCodeModal(); }}
                  className="text-xs text-sky-600 font-semibold"
                >
                  Đổi mã
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenCodeModal(); }}
                className="w-full py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold"
              >
                Tạo mã khám phá của em
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
