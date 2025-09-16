import React from 'react'
import { Calendar, MapPin, Users, DollarSign, Wifi } from 'lucide-react'
import { format } from 'date-fns'

function EventCard({ event, onClick, variant = 'upcoming' }) {
  const isPast = variant === 'past'
  const isFeatured = variant === 'featured'

  return (
    <div
      className={`card hover:shadow-lg transition-all duration-200 cursor-pointer animate-fade-in ${
        isFeatured ? 'ring-2 ring-accent' : ''
      } ${isPast ? 'opacity-75' : ''}`}
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        {event.isVirtual && (
          <div className="absolute top-3 right-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-medium flex items-center space-x-1">
            <Wifi className="w-3 h-3" />
            <span>Virtual</span>
          </div>
        )}
        {isFeatured && (
          <div className="absolute top-3 left-3 bg-primary text-white px-2 py-1 rounded-md text-xs font-bold">
            Featured
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="font-bold text-lg text-gray-900 line-clamp-2">{event.title}</h3>
        
        <p className="text-gray-600 text-sm line-clamp-2">{event.description}</p>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(event.startTime), 'MMM d, yyyy • h:mm a')}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span className="truncate">{event.location}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>{event.currentAttendees}/{event.maxAttendees}</span>
            </div>
            
            <div className="flex items-center space-x-1 font-semibold text-primary">
              <DollarSign className="w-4 h-4" />
              <span>{event.ticketPrice}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {event.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default EventCard