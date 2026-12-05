import React, { useState, useEffect } from 'react';
import { AppRoute, StudentProfile } from './types';
import { 
  getCurrentStudentCode, 
  getStudentProfile, 
  createInitialProfile, 
  saveStudentProfile,
  generateStudentCode,
  setCurrentStudentCode 
} from './services/storageService';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StudentCodeModal } from './components/common/StudentCodeModal';

import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { SelfDiscoveryPage } from './pages/SelfDiscoveryPage';
import { HollandTestPage } from './pages/HollandTestPage';
import { HollandResultPage } from './pages/HollandResultPage';
import { DiscoveryProfilePage } from './pages/DiscoveryProfilePage';
import { ExploreNextPage } from './pages/ExploreNextPage';
import { CareerLibraryPage } from './pages/CareerLibraryPage';
import { CareerDetailPage } from './pages/CareerDetailPage';
import { MissionsPage } from './pages/MissionsPage';
import { AssistantPage } from './pages/AssistantPage';
import { ProfilePage } from './pages/ProfilePage';
import { ResearchDashboardPage } from './pages/ResearchDashboardPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('home');
  const [studentCode, setStudentCode] = useState<string | null>(() => getCurrentStudentCode());
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(null);

  // Khởi tạo hoặc tải hồ sơ khi studentCode thay đổi
  useEffect(() => {
    if (studentCode) {
      let existingProfile = getStudentProfile(studentCode);
      if (!existingProfile) {
        existingProfile = createInitialProfile(studentCode);
        saveStudentProfile(existingProfile);
      }
      setProfile(existingProfile);
    } else {
      setProfile(null);
    }
  }, [studentCode]);

  // Cuộn lên đầu trang mỗi khi chuyển route
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const handleRouteNavigate = (route: AppRoute) => {
    setCurrentRoute(route);
  };

  const handleCodeAssigned = (code: string) => {
    setStudentCode(code);
    setCurrentStudentCode(code);
    let p = getStudentProfile(code);
    if (!p) {
      p = createInitialProfile(code);
      saveStudentProfile(p);
    }
    setProfile(p);
  };

  const handleCodeDeleted = () => {
    setStudentCode(null);
    setProfile(null);
    setCurrentRoute('home');
  };

  const handleProfileUpdated = (updatedProfile: StudentProfile) => {
    setProfile(updatedProfile);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Navigation Bar */}
      <Navbar
        currentRoute={currentRoute}
        onRouteChange={handleRouteNavigate}
        studentCode={studentCode}
        onOpenCodeModal={() => setIsCodeModalOpen(true)}
        onCodeDeleted={handleCodeDeleted}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentRoute === 'home' && (
          <HomePage
            onRouteChange={handleRouteNavigate}
            studentCode={studentCode}
            onOpenCodeModal={() => setIsCodeModalOpen(true)}
          />
        )}

        {currentRoute === 'onboarding' && (
          <OnboardingPage
            onRouteChange={handleRouteNavigate}
            onCodeAssigned={handleCodeAssigned}
          />
        )}

        {currentRoute === 'self-discovery' && (
          <SelfDiscoveryPage
            onRouteChange={handleRouteNavigate}
            hasCompletedHolland={!!profile?.hollandResult}
          />
        )}

        {currentRoute === 'holland-test' && (
          <HollandTestPage
            onRouteChange={handleRouteNavigate}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
          />
        )}

        {currentRoute === 'holland-result' && (
          <HollandResultPage
            onRouteChange={handleRouteNavigate}
            profile={profile}
          />
        )}

        {currentRoute === 'discovery-profile' && (
          <DiscoveryProfilePage
            onRouteChange={handleRouteNavigate}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
          />
        )}

        {currentRoute === 'explore-next' && (
          <ExploreNextPage
            onRouteChange={handleRouteNavigate}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
            onSelectCareer={(id) => setSelectedCareerId(id)}
            onSelectMission={(id) => setSelectedMissionId(id)}
          />
        )}

        {currentRoute === 'careers' && (
          <CareerLibraryPage
            onRouteChange={handleRouteNavigate}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
            onSelectCareer={(id) => setSelectedCareerId(id)}
            onSelectMission={(id) => setSelectedMissionId(id)}
          />
        )}

        {currentRoute === 'career-detail' && (
          <CareerDetailPage
            careerId={selectedCareerId}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
            onRouteChange={handleRouteNavigate}
            onSelectMission={(id) => setSelectedMissionId(id)}
          />
        )}

        {currentRoute === 'missions' && (
          <MissionsPage
            onRouteChange={handleRouteNavigate}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
            selectedMissionId={selectedMissionId}
          />
        )}

        {currentRoute === 'assistant' && (
          <AssistantPage
            onRouteChange={handleRouteNavigate}
            profile={profile}
          />
        )}

        {currentRoute === 'profile' && (
          <ProfilePage
            onRouteChange={handleRouteNavigate}
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
            onProfileDeleted={handleCodeDeleted}
            onSelectCareer={(id) => setSelectedCareerId(id)}
            onSelectMission={(id) => setSelectedMissionId(id)}
          />
        )}

        {currentRoute === 'research' && (
          <ResearchDashboardPage
            onRouteChange={handleRouteNavigate}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onRouteChange={handleRouteNavigate} />

      {/* Modal Quản lý Mã Học Sinh HS-XXXX */}
      <StudentCodeModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
        currentCode={studentCode}
        onCodeSelected={handleCodeAssigned}
        canDismiss={true}
      />
    </div>
  );
}
