import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import EventCard from './EventCard'
import EventModal from './EventModal'

function EventFeed() {
  const { state } = useApp()
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredEvents = state.events.filter(event => {
    if (filter === 'all') return true
    if (filter === 'virtual') return event.isVirtual
    if (filter === 'in-person') return !event.isVirtual
    if (filter === 'today') {
      const today = new Date().toDateString()
      return new Date(event.startTime).toDateString() === today
    }
    return true
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Discover Events</h2>
        
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Events' },
            { id: 'today', label: 'Today' },
            { id: 'virtual', label: 'Virtual' },
            { id: 'in-person', label: 'In Person' }
          ].map(filterOption => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors duration-200 ${
                filter === filterOption.id
                  ? 'bg-primary text-white'
                  : 'bg-surface text-gray-600 hover:bg-gray-100'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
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
          <p className="text-gray-500 text-lg">No events found for this filter.</p>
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

export default EventFeed