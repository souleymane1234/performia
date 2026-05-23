import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './app/auth/AuthContext'
import { ProtectedRoute } from './app/auth/ProtectedRoute'
import { AppLayout } from './app/layout/AppLayout'
import { DrhDashboard } from './app/dashboard/DrhDashboard'
import { ConfigurationPage } from './app/configuration/ConfigurationPage'
import { EmployeeImportWizardPage } from './app/configuration/EmployeeImportWizardPage'
import { ExcelImportWizardPage } from './app/configuration/ExcelImportWizardPage'
import { FormEditorPage } from './app/configuration/FormEditorPage'
import { EvaluationsPage } from './app/evaluations/EvaluationsPage'
import { EvaluationFormPage } from './app/evaluations/EvaluationFormPage'
import { EvaluationResultsPage } from './app/evaluations/EvaluationResultsPage'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<DrhDashboard />} />
              <Route path="configuration" element={<ConfigurationPage />} />
              <Route path="configuration/import-excel" element={<ExcelImportWizardPage />} />
              <Route
                path="configuration/import-employes"
                element={<EmployeeImportWizardPage />}
              />
              <Route
                path="configuration/formulaires/:formId/editeur"
                element={<FormEditorPage />}
              />
              <Route path="evaluations" element={<EvaluationsPage />} />
              <Route path="evaluations/nouvelle" element={<EvaluationFormPage />} />
              <Route path="evaluations/:evaluationId" element={<EvaluationFormPage />} />
              <Route
                path="evaluations/:evaluationId/resultats"
                element={<EvaluationResultsPage />}
              />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
