import React, { Suspense, useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import BoardPage from "./pages/BoardPage";
import IssueDetailPage from "./pages/IssueDetailPage";
import SettingsPage from "./pages/SettingsPage";
import Navigation from "./components/Navigation";
import DarkModeToggle from "./components/DarkModeToggle";
import ErrorToast from "./components/ErrorToast";
import ErrorBoundary from "./components/ErrorBoundary";
import Spinner from "./components/Spinner";
import { useUIStore } from "./stores/uiStore";

const App: React.FC = () => {
  const darkMode = useUIStore((s) => s.darkMode);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <header className="p-4 flex justify-end bg-white dark:bg-gray-800">
          <DarkModeToggle aria-label="Toggle dark mode" />
        </header>
        <ErrorToast />
        <ErrorBoundary>
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route path="/" element={<Navigate to="/board" replace />} />
              <Route path="/board" element={<BoardPage />} />
              <Route path="/issue/:id" element={<IssueDetailPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/board" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default App;
