import React, { useState } from 'react'
import { X, Calendar, MapPin, DollarSign, Users, Image } from 'lucide-react'
import { useApp } from '../context/AppContext'

function CreateEventModal({ onClose }) {
  const { dispatch } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    isVirtual: false,
    ticketPrice: 0,
    maxAttendees: 50,
    tags: [],
    moods: []
  })

  const [newTag, setNewTag] = useState('')
  const [newMood, setNewMood] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newEvent = {
      id: Date.now(),
      ...formData,
      hostId: 1, // Current user ID
      hostName: 'Your Name',
      currentAttendees: 0,
      image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=200&fit=crop'
    }

    dispatch({ type: 'ADD_EVENT', payload: newEvent })
    alert('Event created successfully!')
    onClose()
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }

  const addMood = () => {
    if (newMood.trim() && !formData.moods.includes(newMood.trim())) {
      setFormData(prev => ({
        ...prev,
        moods: [...prev.moods, newMood.trim()]
      }))
      setNewMood('')
    }
  }

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const removeMood = (moodToRemove) => {
    setFormData(prev => ({
      ...prev,
      moods: prev.moods.filter(mood => mood !== moodToRemove)
    }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl max-w-2xl w-full max-h-screen overflow-y-auto shadow-modal animate-slide-up">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Create New Event</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter event title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Describe your event"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Time *
              </label>
              <input
                type="datetime-local"
                required
                value={formData.startTime}
                onChange={(e) => handleInputChange('startTime', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Time *
              </label>
              <input
                type="datetime-local"
                required
                value={formData.endTime}
                onChange={(e) => handleInputChange('endTime', e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Type
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={!formData.isVirtual}
                  onChange={() => handleInputChange('isVirtual', false)}
                  className="text-primary focus:ring-primary"
                />
                <span className="ml-2">In-Person</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  checked={formData.isVirtual}
                  onChange={() => handleInputChange('isVirtual', true)}
                  className="text-primary focus:ring-primary"
                />
                <span className="ml-2">Virtual</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {formData.isVirtual ? 'Meeting Link' : 'Location'} *
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder={formData.isVirtual ? 'Enter meeting link' : 'Enter venue address'}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ticket Price ($) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.ticketPrice}
                onChange={(e) => handleInputChange('ticketPrice', parseFloat(e.target.value))}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Attendees *
              </label>
              <input
                type="number"
                required
                min="1"
                value={formData.maxAttendees}
                onChange={(e) => handleInputChange('maxAttendees', parseInt(e.target.value))}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                className="flex-1 p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Add a tag"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm flex items-center space-x-1"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Moods
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={newMood}
                onChange={(e) => setNewMood(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMood())}
                className="flex-1 p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Add a mood"
              />
              <button
                type="button"
                onClick={addMood}
                className="px-4 py-2 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.moods.map(mood => (
                <span
                  key={mood}
                  className="px-3 py-1 bg-accent bg-opacity-10 text-accent rounded-lg text-sm flex items-center space-x-1"
                >
                  <span>{mood}</span>
                  <button
                    type="button"
                    onClick={() => removeMood(mood)}
                    className="text-accent hover:text-accent opacity-70 hover:opacity-100"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateEventModal