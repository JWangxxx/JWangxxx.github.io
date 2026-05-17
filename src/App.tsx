import { Navigate, Route, Routes } from 'react-router-dom'
import StitchLayout from './stitch/StitchLayout.tsx'
import StitchAbout from './stitch/pages/StitchAbout.tsx'
import StitchContact from './stitch/pages/StitchContact.tsx'
import StitchHome from './stitch/pages/StitchHome.tsx'
import StitchPortfolio from './stitch/pages/StitchPortfolio.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<StitchLayout />}>
        <Route index element={<StitchHome />} />
        <Route path="about" element={<StitchAbout />} />
        <Route path="portfolio" element={<StitchPortfolio />} />
        <Route path="contact" element={<StitchContact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
