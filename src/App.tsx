import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import RBAppLayout from './components/RBAppLayout'
import RBHome from './pages/rb-app/Home'
import RBBuilder from './pages/rb-app/Builder'
import RBPreview from './pages/rb-app/Preview'
import RBProof from './pages/rb-app/Proof'
import StepPage from './pages/rb/StepPage'
import ProofPage from './pages/rb/ProofPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AI Resume Builder App Routes */}
        <Route path="/" element={<RBAppLayout />}>
          <Route index element={<RBHome />} />
          <Route path="builder" element={<RBBuilder />} />
          <Route path="preview" element={<RBPreview />} />
          <Route path="proof" element={<RBProof />} />
        </Route>

        {/* AI Resume Builder — Build Track (The Learning Path) */}
        <Route path="rb/proof" element={<ProofPage />} />
        <Route path="rb/:stepId" element={<StepPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
