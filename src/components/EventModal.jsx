import React from 'react'
import { X, Calendar, MapPin, Users, DollarSign, Heart, Share2, Wifi } from 'lucide-react'
import { format } from 'date-fns'
import { useApp } from '../context/AppContext'

function EventModal({ event, onClose }) {
  const { dispatch } = useApp()

  const handlePurchaseTicket = () => {
    const newTicket = {
      id: Date.now(),
      eventId: event.id,
      purchaseDate: new Date().toISOString(),
      pricePaid: event.ticketPrice,
      status: 'confirmed'
    }
    
    dispatch({ type: 'PURCHASE_TICKET', payload: newTicket })
    alert('Ticket purchased successfully!')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl max-w-2xl w-full max-h-screen overflow-y-auto shadow-modal animate-slide-up">
        <div className="relative">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-64 object-cover rounded-t-xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
          >
            <X className="w-5 h-5" />
          </button>
          {event.isVirtual && (
            <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-lg text-sm font-medium flex items-center space-x-1">
              <Wifi className="w-4 h-4" />
              <span>Virtual Event</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h1>
            <p className="text-gray-600 leading-relaxed">{event.description}</p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-3 text-gray-600">
              <Calendar className="w-5 h-5" />
              <div>
                <p className="font-medium">{format(new Date(event.startTime), 'EEEE, MMMM d, yyyy')}</p>
                <p className="text-sm">
                  {format(new Date(event.startTime), 'h:mm a')} - {format(new Date(event.endTime), 'h:mm a')}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-gray-600">
              <MapPin className="w-5 h-5" />
              <span>{event.location}</span>
            </div>

            <div className="flex items-center space-x-3 text-gray-600">
              <Users className="w-5 h-5" />
              <span>{event.currentAttendees} of {event.maxAttendees} attending</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {event.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Moods</h3>
            <div className="flex flex-wrap gap-2">
              {event.moods.map(mood => (
                <span
                  key={mood}
                  className="px-3 py-1 bg-accent bg-opacity-10 text-accent text-sm rounded-lg"
                >
                  {mood}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg mb-6">
            <div>
              <p className="text-2xl font-bold text-primary">${event.ticketPrice}</p>
              <p className="text-sm text-gray-600">per ticket</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Hosted by</p>
              <p className="font-semibold">{event.hostName}</p>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handlePurchaseTicket}
              className="flex-1 btn-primary flex items-center justify-center space-x-2"
            >
              <DollarSign className="w-4 h-4" />
              <span>Buy Ticket</span>
            </button>
            
            <button className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Heart className="w-5 h-5 text-gray-600" />
            </button>
            
            <button className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventModal