import React, { useState } from 'react'
import { Search, Filter, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import EventCard from './EventCard'
import EventModal from './EventModal'

function SearchPage() {
  const { state, dispatch } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  const filteredEvents = state.events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = !state.searchFilters.category || 
                           event.tags.includes(state.searchFilters.category)

    const matchesMood = !state.searchFilters.mood || 
                       event.moods.includes(state.searchFilters.mood)

    const matchesPrice = event.ticketPrice >= state.searchFilters.priceRange[0] &&
                        event.ticketPrice <= state.searchFilters.priceRange[1]

    return matchesSearch && matchesCategory && matchesMood && matchesPrice
  })

  const handleFilterChange = (filterType, value) => {
    dispatch({
      type: 'SET_SEARCH_FILTERS',
      payload: { [filterType]: value }
    })
  }

  const clearFilters = () => {
    dispatch({
      type: 'SET_SEARCH_FILTERS',
      payload: {
        category: '',
        mood: '',
        date: '',
        location: '',
        priceRange: [0, 100]
      }
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Events</h2>
        
        <div className="flex space-x-3 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search events, tags, or descriptions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 border rounded-lg transition-colors ${
              showFilters ? 'bg-primary text-white' : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {showFilters && (
          <div className="bg-surface rounded-lg p-4 border border-gray-200 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-primary hover:underline"
              >
                Clear all
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={state.searchFilters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All categories</option>
                  <option value="music">Music</option>
                  <option value="comedy">Comedy</option>
                  <option value="tech">Tech</option>
                  <option value="art">Art</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
                <select
                  value={state.searchFilters.mood}
                  onChange={(e) => handleFilterChange('mood', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Any mood</option>
                  <option value="relaxed">Relaxed</option>
                  <option value="energetic">Energetic</option>
                  <option value="fun">Fun</option>
                  <option value="inspiring">Inspiring</option>
                  <option value="sophisticated">Sophisticated</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={state.searchFilters.priceRange[1]}
                  onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$0</span>
                  <span>${state.searchFilters.priceRange[1]}</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={state.searchFilters.date}
                  onChange={(e) => handleFilterChange('date', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mb-4">
        <p className="text-gray-600">
          Found {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
          {searchQuery && (
            <span> for "<span className="font-semibold">{searchQuery}</span>"</span>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map(event => (
          <EventCard
            key={event.id}
            event={event}
            onClick={() => setSelectedEvent(event)}
            variant="upcoming"
          />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No events found matching your criteria.</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-primary hover:underline"
          >
            Clear filters and try again
          </button>
        </div>
      )}

      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
    </div>
  )
}

export default SearchPage