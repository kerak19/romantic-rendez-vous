import { useState } from 'react'
import { FloatingHearts } from '@/components/FloatingHearts'
import { InvitationCard } from '@/components/InvitationCard'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <FloatingHearts />
      <InvitationCard 
        isOpen={isOpen} 
        onToggle={() => setIsOpen(!isOpen)}
        variant="romantic"
      />
    </div>
  )
}

export default App