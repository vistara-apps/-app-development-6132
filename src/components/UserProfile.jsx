import React, { useState } from 'react'
import { Edit, Settings, Heart, Calendar, Users, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'

function UserProfile() {
  const { state, dispatch } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState(state.user)

  const handleSave = () => {
    dispatch({ type: 'SET_USER', payload: editedUser })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedUser(state.user)
    setIsEditing(false)
  }

  const userEvents = state.events.filter(event => event.hostId === state.user.id)
  const userTickets = state.tickets.length

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="card">
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">
                {state.user.username.charAt(0).toUpperCase()}
              </span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedUser.username}
                      onChange={(e) => setEditedUser(prev => ({ ...prev, username: e.target.value }))}
                      className="text-2xl font-bold bg-transparent border-b border-primary focus:outline-none"
                    />
                  ) : (
                    <h1 className="text-2xl font-bold text-gray-900">{state.user.username}</h1>
                  )}
                  <p className="text-gray-600">{state.user.email}</p>
                </div>
                
                <div className="flex space-x-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={handleSave}
                        className="btn-primary text-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="btn-secondary text-sm"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="p-2 text-gray-400 hover:text-primary transition-colors"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">{userTickets}</p>
                  <p className="text-sm text-gray-600">Events Attended</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">{userEvents.length}</p>
                  <p className="text-sm text-gray-600">Events Hosted</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-500">4.8</p>
                  <p className="text-sm text-gray-600">Host Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Preferences</h2>
          
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interests
                </label>
                <input
                  type="text"
                  value={editedUser.preferences.join(', ')}
                  onChange={(e) => setEditedUser(prev => ({
                    ...prev,
                    preferences: e.target.value.split(', ').filter(p => p.trim())
                  }))}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter interests separated by commas"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {state.user.preferences.map(preference => (
                <span
                  key={preference}
                  className="px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-lg text-sm"
                >
                  {preference}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <p className="text-lg font-semibold text-gray-900">12</p>
            <p className="text-sm text-gray-600">Liked Events</p>
          </div>
          
          <div className="card text-center">
            <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <p className="text-lg font-semibold text-gray-900">3</p>
            <p className="text-sm text-gray-600">Upcoming Events</p>
          </div>
          
          <div className="card text-center">
            <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-lg font-semibold text-gray-900">47</p>
            <p className="text-sm text-gray-600">People Met</p>
          </div>
          
          <div className="card text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-lg font-semibold text-gray-900">24</p>
            <p className="text-sm text-gray-600">Reviews Left</p>
          </div>
        </div>

        {/* Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <h3 className="font-medium text-gray-900">Email Notifications</h3>
                <p className="text-sm text-gray-600">Receive notifications about new events</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <h3 className="font-medium text-gray-900">Push Notifications</h3>
                <p className="text-sm text-gray-600">Get notified about event updates</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium text-gray-900">Host Mode</h3>
                <p className="text-sm text-gray-600">Enable event creation and management</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={state.user.isHost}
                  onChange={() => dispatch({ type: 'TOGGLE_HOST_MODE' })}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary peer-focus:ring-opacity-25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile