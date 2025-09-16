import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: 1,
    username: 'musiclover23',
    email: 'user@example.com',
    profilePicUrl: '',
    preferences: ['music', 'comedy', 'tech'],
    isHost: false
  },
  events: [
    {
      id: 1,
      title: 'Jazz Night at Blue Note',
      description: 'Intimate jazz performance featuring local artists',
      startTime: '2024-01-15T20:00:00',
      endTime: '2024-01-15T23:00:00',
      location: 'Blue Note Cafe, Downtown',
      isVirtual: false,
      ticketPrice: 25,
      tags: ['jazz', 'music', 'intimate'],
      moods: ['relaxed', 'sophisticated'],
      hostId: 2,
      hostName: 'Blue Note Venue',
      maxAttendees: 50,
      currentAttendees: 23,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Virtual Comedy Open Mic',
      description: 'Join us for laughs with emerging comedians',
      startTime: '2024-01-16T19:30:00',
      endTime: '2024-01-16T21:30:00',
      location: 'Online',
      isVirtual: true,
      ticketPrice: 10,
      tags: ['comedy', 'virtual', 'interactive'],
      moods: ['fun', 'energetic'],
      hostId: 3,
      hostName: 'Comedy Collective',
      maxAttendees: 100,
      currentAttendees: 67,
      image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=400&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Tech Startup Pitch Night',
      description: 'Watch innovative startups pitch their ideas',
      startTime: '2024-01-17T18:00:00',
      endTime: '2024-01-17T21:00:00',
      location: 'Innovation Hub, Tech District',
      isVirtual: false,
      ticketPrice: 15,
      tags: ['tech', 'networking', 'startup'],
      moods: ['inspiring', 'professional'],
      hostId: 4,
      hostName: 'Innovation Hub',
      maxAttendees: 200,
      currentAttendees: 145,
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop'
    }
  ],
  tickets: [
    {
      id: 1,
      eventId: 1,
      purchaseDate: '2024-01-10T10:00:00',
      pricePaid: 25,
      status: 'confirmed'
    }
  ],
  searchFilters: {
    category: '',
    mood: '',
    date: '',
    location: '',
    priceRange: [0, 100]
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'ADD_EVENT':
      return { ...state, events: [...state.events, action.payload] }
    case 'UPDATE_EVENT':
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload.id ? { ...event, ...action.payload } : event
        )
      }
    case 'PURCHASE_TICKET':
      return {
        ...state,
        tickets: [...state.tickets, action.payload],
        events: state.events.map(event =>
          event.id === action.payload.eventId
            ? { ...event, currentAttendees: event.currentAttendees + 1 }
            : event
        )
      }
    case 'SET_SEARCH_FILTERS':
      return { ...state, searchFilters: { ...state.searchFilters, ...action.payload } }
    case 'TOGGLE_HOST_MODE':
      return { ...state, user: { ...state.user, isHost: !state.user.isHost } }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}