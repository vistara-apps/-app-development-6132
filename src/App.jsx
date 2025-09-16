import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import TabNavigation from './components/TabNavigation'
import EventFeed from './components/EventFeed'
import SearchPage from './components/SearchPage'
import TicketWallet from './components/TicketWallet'
import HostDashboard from './components/HostDashboard'
import UserProfile from './components/UserProfile'

function App() {
  const [activeTab, setActiveTab] = useState('feed')

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'feed':
        return <EventFeed />
      case 'search':
        return <SearchPage />
      case 'tickets':
        return <TicketWallet />
      case 'host':
        return <HostDashboard />
      case 'profile':
        return <UserProfile />
      default:
        return <EventFeed />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main className="pb-20">
          {renderActiveTab()}
        </main>
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </AppProvider>
  )
}

export default App