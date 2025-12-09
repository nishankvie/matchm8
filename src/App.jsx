/**
 * MatchM8 - App Component
 * 
 * Main application wrapper that handles:
 * - Route definitions for all screens
 * - Global layout structure
 * - Navigation state management
 */
import { Routes, Route, Navigate } from 'react-router-dom'

// Screen imports
import Onboarding from './screens/Onboarding'
import MainFeed from './screens/MainFeed'
import PersonProfile from './screens/PersonProfile'
import EventDetail from './screens/EventDetail'
import ChatScheduler from './screens/ChatScheduler'
import DemoFlow from './screens/DemoFlow'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Main application routes */}
        <Route path="/" element={<Navigate to="/demo" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/feed" element={<MainFeed />} />
        <Route path="/profile/:id" element={<PersonProfile />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route path="/chat/:id" element={<ChatScheduler />} />
        
        {/* Demo flow route - showcases all screens in sequence */}
        <Route path="/demo" element={<DemoFlow />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/demo" replace />} />
      </Routes>
    </div>
  )
}

export default App


