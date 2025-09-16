import React from 'react'
import { Home, Search, Ticket, Users, User } from 'lucide-react'

const tabs = [
  { id: 'feed', label: 'Feed', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'tickets', label: 'Tickets', icon: Ticket },
  { id: 'host', label: 'Host', icon: Users },
  { id: 'profile', label: 'Profile', icon: User },
]

function TabNavigation({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-around py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center py-2 px-3 min-w-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-primary'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                <Icon className={`w-5 h-5 mb-1 ${isActive ? 'fill-current' : ''}`} />
                <span className="text-xs font-medium truncate">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default TabNavigation