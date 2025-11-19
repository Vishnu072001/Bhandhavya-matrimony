// src/App.jsx
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Shared components
import Header from './componets/Header';
import Footer from './componets/footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/contact';

// Admin pages
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminRegister from './pages/admin/Register';
import AdminFindMatch from './pages/admin/FindMatch';
import CandidatesPage from './pages/admin/CandidatesPage';
import ProfileMatch from './pages/admin/ProfileMatch';
import ViewMatchProfile from './pages/admin/ViewMatchProfile';

import ViewProfiles from './pages/admin/ViewProfiles';
import AdminSettings from './pages/admin/AdminSettings'; // NEW PAGE

const App = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hide Header/Footer for admin pages */}
      {!isAdminRoute && <Header />}

      <main className="flex-1">
        <Routes>

          {/* 🌐 PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* 🔐 ADMIN ROUTES */}
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute type="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/register"
            element={
              <ProtectedRoute type="admin">
                <AdminRegister />
              </ProtectedRoute>
            }
          />

          {/* ⭐ FIXED: FORCE REMOUNT ON HARD REFRESH */}
          <Route
            path="/admin/find-match"
            element={
              <ProtectedRoute type="admin">
                <AdminFindMatch key={sessionStorage.getItem("FINDMATCH_LAST_VISIT")} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/candidates"
            element={
              <ProtectedRoute type="admin">
                <CandidatesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/view-profiles"
            element={
              <ProtectedRoute type="admin">
                <ViewProfiles />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/profile-match"
            element={
              <ProtectedRoute type="admin">
                <ProfileMatch />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/view-match/:id"
            element={
              <ProtectedRoute type="admin">
                <ViewMatchProfile />
              </ProtectedRoute>
            }
          />

          {/* ⚙️ ADMIN SETTINGS */}
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute type="admin">
                <AdminSettings />
              </ProtectedRoute>
            }
          />

          {/* ❌ 404 */}
          <Route
            path="*"
            element={<div className="p-8 text-center">Page Not Found</div>}
          />

        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default App;
