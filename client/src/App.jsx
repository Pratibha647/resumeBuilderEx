import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import SharedResume from './pages/SharedResume'
import ChooseTemplate from './pages/ChooseTemplate'
import Features from './pages/Features'
import Contact from './pages/Contact'
import ResumeBuilder from './pages/ResumeBuilder'
import Layout from './components/Layout'
import { Toaster } from 'react-hot-toast'
import UserProvider from './context/UserContext'

function App() {
  return (
    <UserProvider>
      <Routes>
        {/* Routes wrapped in Layout (with Navbar) */}
        <Route element={<Layout />}>
          <Route path='/' element={<LandingPage />} />
          <Route path='/features' element={<Features />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/dashboard' element={<Dashboard />} />
        </Route>

        {/* Routes outside Layout (without Navbar) */}
        <Route path='/resume/:resumeId/*' element={<ResumeBuilder />} />
        <Route path='/share/:resumeId' element={<SharedResume />} />
      </Routes>

      <Toaster toastOptions={{
        className: "",
        style: { fontSize: "13px" }
      }} />
    </UserProvider>
  )
}

export default App
