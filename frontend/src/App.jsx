import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppLayout from './layouts/AppLayout'
import MonitoringProvider from './features/monitoring/MonitoringProvider'
import DashboardPage from './pages/DashboardPage'
import PostureMonitorPage from './pages/PostureMonitorPage'
import EyeHealthPage from './pages/EyeHealthPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <MonitoringProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="posture-monitor" element={<PostureMonitorPage />} />
            <Route path="eye-health" element={<EyeHealthPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MonitoringProvider>
  )
}

export default App
