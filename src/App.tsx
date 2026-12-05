import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PragyaProvider } from './context/PragyaContext';
import { LandingPage } from './pages/LandingPage';
import { LoginRegistrationPage } from './pages/LoginRegistrationPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { ExploreWorldsPage } from './pages/ExploreWorldsPage';
import { CourseDetailsPage } from './pages/CourseDetailsPage';
import { VideoLearningPage } from './pages/VideoLearningPage';
import { QuizGamePage } from './pages/QuizGamePage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { PreviousPapersPage } from './pages/PreviousPapersPage';
import { StudyResourcesPage } from './pages/StudyResourcesPage';
import { AICompanionPage } from './pages/AICompanionPage';
import { MyProgressPage } from './pages/MyProgressPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { HelpDeskPage } from './pages/HelpDeskPage';
import { StudentProfilePage } from './pages/StudentProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { DungeonQuizPage } from './pages/DungeonQuizPage';
import { CourseAdventuresPage } from './pages/CourseAdventuresPage';
import { CourseIntroPage } from './pages/CourseIntroPage';
import { CourseGameplayPage } from './pages/CourseGameplayPage';
import { LearningCheckpointPage } from './pages/LearningCheckpointPage';
import { CourseWorldMapPage } from './pages/CourseWorldMapPage';
import { MissionCompletePage } from './pages/MissionCompletePage';

export const App: React.FC = () => {
  return (
    <PragyaProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/landing-page" element={<LandingPage />} />
          <Route path="/login-registration" element={<LoginRegistrationPage />} />
          <Route path="/student-dashboard" element={<StudentDashboardPage />} />
          <Route path="/explore-worlds" element={<ExploreWorldsPage />} />
          <Route path="/course-details" element={<CourseDetailsPage />} />
          <Route path="/video-learning" element={<VideoLearningPage />} />
          <Route path="/quiz-game" element={<QuizGamePage />} />
          <Route path="/question-bank" element={<QuestionBankPage />} />
          <Route path="/previous-papers" element={<PreviousPapersPage />} />
          <Route path="/study-resources" element={<StudyResourcesPage />} />
          <Route path="/ai-companion" element={<AICompanionPage />} />
          <Route path="/my-progress" element={<MyProgressPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/help-desk" element={<HelpDeskPage />} />
          <Route path="/student-profile" element={<StudentProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/dungeon-quiz" element={<DungeonQuizPage />} />
          <Route path="/course-adventures" element={<CourseAdventuresPage />} />
          <Route path="/course-intro" element={<CourseIntroPage />} />
          <Route path="/course-gameplay" element={<CourseGameplayPage />} />
          <Route path="/course-checkpoint" element={<LearningCheckpointPage />} />
          <Route path="/course-world-map" element={<CourseWorldMapPage />} />
          <Route path="/mission-complete" element={<MissionCompletePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PragyaProvider>
  );
};

export default App;
