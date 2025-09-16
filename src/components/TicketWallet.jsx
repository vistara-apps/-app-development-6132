import React, { useState } from 'react'
import { Ticket, Calendar, MapPin, QrCode, Share2 } from 'lucide-react'
import { format } from 'date-fns'
import { useApp } from '../context/AppContext'

function TicketWallet() {
  const { state } = useApp()
  const [selectedTicket, setSelectedTicket] = useState(null)

  const ticketsWithEvents = state.tickets.map(ticket => ({
    ...ticket,
    event: state.events.find(event => event.id === ticket.eventId)
  }))

  const upcomingTickets = ticketsWithEvents.filter(ticket => 
    new Date(ticket.event.startTime) > new Date()
  )

  const pastTickets = ticketsWithEvents.filter(ticket => 
    new Date(ticket.event.startTime) <= new Date()
  )

  const TicketCard = ({ ticket, isPast = false }) => (
    <div
      className={`card hover:shadow-lg transition-all duration-200 cursor-pointer ${
        isPast ? 'opacity-75' : ''
      }`}
      onClick={() => setSelectedTicket(ticket)}
    >
      <div className="flex items-start space-x-4">
        <img
          src={ticket.event.image}
          alt={ticket.event.title}
          className="w-20 h-20 object-cover rounded-lg"
        />
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{ticket.event.title}</h3>
          
          <div className="mt-2 space-y-1 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(ticket.event.startTime), 'MMM d, yyyy • h:mm a')}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span className="truncate">{ticket.event.location}</span>
            </div>
          </div>
          
          <div className="mt-3 flex items-center justify-between">
            <span className={`px-2 py-1 text-xs rounded-full ${
              ticket.status === 'confirmed' 
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {ticket.status}
            </span>
            
            <div className="text-right">
              <p className="text-sm font-semibold text-primary">${ticket.pricePaid}</p>
              <p className="text-xs text-gray-500">
                {format(new Date(ticket.purchaseDate), 'MMM d')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My Tickets</h2>
        <p className="text-gray-600">
          {upcomingTickets.length} upcoming, {pastTickets.length} past events
        </p>
      </div>

      {upcomingTickets.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingTickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        </div>
      )}

      {pastTickets.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Past Events</h3>
          <div className="space-y-4">
            {pastTickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} isPast />
            ))}
          </div>
        </div>
      )}

      {ticketsWithEvents.length === 0 && (
        <div className="text-center py-12">
          <Ticket className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No tickets yet</h3>
          <p className="text-gray-600 mb-6">Start discovering events and book your first experience!</p>
          <button className="btn-primary">
            Explore Events
          </button>
        </div>
      )}

      {selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
        />
      )}
    </div>
  )
}

function TicketModal({ ticket, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl max-w-md w-full shadow-modal animate-slide-up">
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Ticket className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Your Ticket</h2>
          </div>

          <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white mb-6">
            <h3 className="font-bold text-lg mb-2">{ticket.event.title}</h3>
            <div className="space-y-2 text-sm opacity-90">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(ticket.event.startTime), 'EEEE, MMM d, yyyy')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{ticket.event.location}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white border-opacity-20">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-75">Ticket ID</p>
                  <p className="font-mono">#{ticket.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-75">Price Paid</p>
                  <p className="font-bold">${ticket.pricePaid}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mb-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <QrCode className="w-24 h-24 text-gray-600" />
            </div>
          </div>

          <div className="flex space-x-3">
            <button className="flex-1 btn-secondary">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button
              onClick={onClose}
              className="flex-1 btn-primary"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TicketWallet