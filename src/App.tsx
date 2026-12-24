import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { QaDataProvider } from './context/QaDataContext'
import { AppsPage } from './pages/bugs/apps'
import { BugsListPage } from './pages/bugs/list'
import { CategoriesPage } from './pages/bugs/categories'
import { DashboardPage } from './pages/DashboardPage'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/loginpage/LoginPage'
import { ManualBookPage } from './pages/manual-book'
import { TestingDocsPage } from './pages/testing'

function LandingRoute() {
  const navigate = useNavigate()
  return <LandingPage onNavigateLogin={() => navigate('/login')} />
}

function App() {
  return (
    <QaDataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingRoute />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/bugs" element={<Navigate to="/bugs/categories" replace />} />
          <Route path="/bugs/categories" element={<CategoriesPage />} />
          <Route path="/bugs/apps" element={<AppsPage />} />
          <Route path="/bugs/list" element={<BugsListPage />} />
          <Route path="/testing" element={<TestingDocsPage />} />
          <Route path="/manual-book" element={<ManualBookPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QaDataProvider>
  )
}

export default App
