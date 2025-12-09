/**
 * Demo Flow Screen
 * 
 * Interactive demo that walks users through the complete flow:
 * 1. Onboarding → 2. Discover → 3. Profile → 4. Event → 5. Chat/Schedule
 * 
 * Features:
 * - Step indicator showing current position
 * - Navigation buttons to move through flow
 * - Embedded screens with callback handlers
 */
import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { Button } from '../components/ui'
import { users, events } from '../data/mockData'

// Import all screens
import Onboarding from './Onboarding'
import MainFeed from './MainFeed'
import PersonProfile from './PersonProfile'
import EventDetail from './EventDetail'
import ChatScheduler from './ChatScheduler'

// Flow steps configuration
const flowSteps = [
  { id: 1, name: 'Onboarding', description: 'Welcome & Setup' },
  { id: 2, name: 'Discover', description: 'Main Feed' },
  { id: 3, name: 'Profile', description: 'View Match' },
  { id: 4, name: 'Event', description: 'Event Details' },
  { id: 5, name: 'Schedule', description: 'Chat & Schedule' },
]

function DemoFlow() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedUser, setSelectedUser] = useState(users[0])
  const [selectedEvent, setSelectedEvent] = useState(events[0])
  
  // Navigation handlers
  const goToStep = (step) => {
    setCurrentStep(Math.max(1, Math.min(5, step)))
  }
  
  const nextStep = () => goToStep(currentStep + 1)
  const prevStep = () => goToStep(currentStep - 1)
  const restart = () => {
    setCurrentStep(1)
    setSelectedUser(users[0])
    setSelectedEvent(events[0])
  }
  
  // Callbacks for screen interactions
  const handleOnboardingComplete = () => nextStep()
  
  const handleViewProfile = (user) => {
    setSelectedUser(user)
    goToStep(3)
  }
  
  const handleInvite = (user) => {
    setSelectedUser(user)
    goToStep(5)
  }
  
  const handleViewEvent = (event) => {
    setSelectedEvent(event)
    goToStep(4)
  }
  
  const handleInviteFriend = (user) => {
    setSelectedUser(user)
    goToStep(5)
  }
  
  // Render current screen
  const renderScreen = () => {
    switch (currentStep) {
      case 1:
        return <Onboarding onComplete={handleOnboardingComplete} />
      case 2:
        return (
          <MainFeed 
            onViewProfile={handleViewProfile}
            onInvite={handleInvite}
            onViewEvent={handleViewEvent}
          />
        )
      case 3:
        return (
          <PersonProfile 
            user={selectedUser}
            onInvite={handleInvite}
            onBack={prevStep}
          />
        )
      case 4:
        return (
          <EventDetail 
            event={selectedEvent}
            onInviteFriend={handleInviteFriend}
            onBack={() => goToStep(2)}
          />
        )
      case 5:
        return (
          <ChatScheduler 
            user={selectedUser}
            onBack={prevStep}
          />
        )
      default:
        return <Onboarding onComplete={handleOnboardingComplete} />
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Demo Navigation Bar */}
      <div className="bg-gray-800 border-b border-gray-700 sticky top-0 z-[100]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-between py-3">
            {/* Left: Demo Label & Reset */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center text-white font-bold text-sm">
                  M8
                </div>
                <span className="text-white font-semibold">Demo Mode</span>
              </div>
              
              <button
                onClick={restart}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-gray-700 rounded-md transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Restart
              </button>
            </div>
            
            {/* Center: Step Indicator */}
            <div className="hidden md:flex items-center gap-2">
              {flowSteps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => goToStep(step.id)}
                  className={`
                    flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all
                    ${currentStep === step.id 
                      ? 'bg-primary text-white' 
                      : currentStep > step.id
                        ? 'bg-gray-700 text-white'
                        : 'text-gray-500 hover:text-gray-300'
                    }
                  `}
                >
                  <span className={`
                    w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold
                    ${currentStep === step.id 
                      ? 'bg-white/20' 
                      : currentStep > step.id
                        ? 'bg-green-500/50'
                        : 'bg-gray-600'
                    }
                  `}>
                    {currentStep > step.id ? '✓' : step.id}
                  </span>
                  <span className="hidden lg:inline">{step.name}</span>
                </button>
              ))}
            </div>
            
            {/* Right: Navigation Arrows */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="text-gray-400 hover:text-white disabled:opacity-30"
                aria-label="Previous step"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline ml-1">Prev</span>
              </Button>
              
              <div className="text-sm text-gray-500 px-2">
                {currentStep} / {flowSteps.length}
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={nextStep}
                disabled={currentStep === 5}
                className="text-gray-400 hover:text-white disabled:opacity-30"
                aria-label="Next step"
              >
                <span className="hidden sm:inline mr-1">Next</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {/* Mobile Step Indicator */}
          <div className="md:hidden pb-3">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span>{flowSteps[currentStep - 1].name}</span>
              <span>{flowSteps[currentStep - 1].description}</span>
            </div>
            <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / flowSteps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Screen Content */}
      <div className="flex-1">
        <div className="bg-gray-50 min-h-full">
          {renderScreen()}
        </div>
      </div>
      
      {/* Flow Description Footer */}
      <div className="bg-gray-800 border-t border-gray-700 py-4">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center justify-center gap-8 text-sm">
            <span className="text-gray-400">
              <strong className="text-white">Flow:</strong> Discover → Profile → Invite → Schedule
            </span>
            <span className="text-gray-500">
              Click through the screens or use the navigation arrows
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DemoFlow


