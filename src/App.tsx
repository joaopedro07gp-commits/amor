import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { useLock } from '@/hooks/useLock';
import { useQuiz } from '@/hooks/useQuiz';
import Home from '@/pages/Home';
import Quiz from '@/pages/Quiz';
import LockPage from '@/pages/LockPage';
import Proposal from '@/pages/Proposal';
import Final from '@/pages/Final';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';
import ManageQuestions from '@/pages/ManageQuestions';

function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return null;
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function RequireLockUnlocked({ children }: { children: React.ReactNode }) {
  const { lockState, loading } = useLock();
  if (loading) return null;
  if (lockState !== 'unlocked') return <Navigate to="/lock" replace />;
  return <>{children}</>;
}

function RequireQuizCompleted({ children }: { children: React.ReactNode }) {
  const { progress, loading } = useQuiz();
  if (loading) return null;
  if (!progress?.completed) return <Navigate to="/quiz" replace />;
  return <>{children}</>;
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [key, setKey] = useState(location.key);
  useEffect(() => setKey(location.key), [location]);
  return (
    <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/lock" element={<LockPage />} />
            <Route path="/proposal" element={<RequireLockUnlocked><Proposal /></RequireLockUnlocked>} />
            <Route path="/final" element={<RequireQuizCompleted><Final /></RequireQuizCompleted>} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin/*"
              element={
                <RequireAdmin>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="questions" element={<ManageQuestions />} />
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  </Routes>
                </RequireAdmin>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </BrowserRouter>
    </AuthProvider>
  );
}
