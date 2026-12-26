import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { GuestRoute, ProtectedRoute } from './components/ProtectedRoute'
import { Toaster } from './components/ui/sonner'
import { AuthProvider } from './context/AuthContext'
import { QaDataProvider } from './context/QaDataContext'
import { AppsPage } from './pages/bugs/apps'
import { BugsListPage } from './pages/bugs/list'
import { CategoriesPage } from './pages/bugs/categories'
import { DashboardPage } from './pages/DashboardPage'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/loginpage/LoginPage'
import { ManualBookPage } from './pages/manual-book'
import { TestingDocsPage } from './pages/testing'
import { UsersPage } from './pages/users'

function LandingRoute() {
  const navigate = useNavigate()
  return <LandingPage onNavigateLogin={() => navigate('/login')} />
}

function App() {
  return (
    <AuthProvider>
      <QaDataProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingRoute />} />
            <Route
              path="/login"
              element={
                <GuestRoute>
                  <LoginPage />
                </GuestRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bugs"
              element={
                <ProtectedRoute>
                  <Navigate to="/bugs/list" replace />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bugs/categories"
              element={
                <ProtectedRoute>
                  <CategoriesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bugs/apps"
              element={
                <ProtectedRoute>
                  <AppsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bugs/list"
              element={
                <ProtectedRoute>
                  <BugsListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/testing"
              element={
                <ProtectedRoute>
                  <TestingDocsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manual-book"
              element={
                <ProtectedRoute>
                  <ManualBookPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/users"
              element={
                <ProtectedRoute>
                  <UsersPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" richColors closeButton />
      </QaDataProvider>
    </AuthProvider>
  )
}

export default App
