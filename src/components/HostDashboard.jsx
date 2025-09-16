import React, { useState } from 'react'
import { Plus, BarChart3, Calendar, Users, DollarSign, Edit } from 'lucide-react'
import { useApp } from '../context/AppContext'
import CreateEventModal from './CreateEventModal'

function HostDashboard() {
  const { state, dispatch } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const toggleHostMode = () => {
    dispatch({ type: 'TOGGLE_HOST_MODE' })
  }

  const userEvents = state.events.filter(event => event.hostId === state.user.id)
  const totalRevenue = userEvents.reduce((sum, event) => 
    sum + (event.currentAttendees * event.ticketPrice), 0
  )
  const totalAttendees = userEvents.reduce((sum, event) => 
    sum + event.currentAttendees, 0
  )

  if (!state.user.isHost) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Become a Host</h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start creating and managing your own events. Share your passion and connect with your audience.
          </p>
          <button
            onClick={toggleHostMode}
            className="btn-primary"
          >
            Enable Host Mode
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Host Dashboard</h2>
          <p className="text-gray-600">Manage your events and track performance</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Event</span>
        </button>
      </div>

      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'events', label: 'My Events', icon: Calendar },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          ].map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-surface text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{userEvents.length}</p>
                  <p className="text-gray-600">Total Events</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-accent bg-opacity-10 rounded-lg">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{totalAttendees}</p>
                  <p className="text-gray-600">Total Attendees</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">${totalRevenue}</p>
                  <p className="text-gray-600">Total Revenue</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setShowCreateModal(true)}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <Plus className="w-8 h-8 text-primary mb-2" />
                <h4 className="font-semibold text-gray-900">Create New Event</h4>
                <p className="text-sm text-gray-600">Set up your next amazing experience</p>
              </button>
              
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <BarChart3 className="w-8 h-8 text-accent mb-2" />
                <h4 className="font-semibold text-gray-900">View Analytics</h4>
                <p className="text-sm text-gray-600">Track your event performance</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'events' && (
        <div className="space-y-4">
          {userEvents.length > 0 ? (
            userEvents.map(event => (
              <div key={event.id} className="card">
                <div className="flex items-start space-x-4">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{event.title}</h3>
                        <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                        
                        <div className="mt-3 flex items-center space-x-4 text-sm text-gray-600">
                          <span>{event.currentAttendees}/{event.maxAttendees} attendees</span>
                          <span>${event.ticketPrice} per ticket</span>
                          <span>${event.currentAttendees * event.ticketPrice} revenue</span>
                        </div>
                      </div>
                      
                      <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No events yet</h3>
              <p className="text-gray-600 mb-6">Create your first event to get started!</p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                Create Event
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics</h3>
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Analytics dashboard coming soon!</p>
          </div>
        </div>
      )}

      {showCreateModal && (
        <CreateEventModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}

export default HostDashboard