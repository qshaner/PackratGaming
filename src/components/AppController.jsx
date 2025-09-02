import { useState } from 'react'

import EventsCalendarPage from './EventCalendar'
import EventDetailPage from './EventDetailPage'
import GameNightsPage from './GameNights'
import TableReservationsPage from './TableReservationsPage'
import ContactPage from './ContactPage'
import HomePage from './HomePage'

const HomeController = () => {
  const [currentPage, setCurrentPage] = useState('home')

  const Navigation = () => (
    <nav className='bg-gray-100 px-6 py-4 shadow-sm'>
      <div className='max-w-6xl mx-auto flex items-center justify-between'>
        <div className='text-2xl font-bold text-gray-800'>Logo</div>
        <div className='flex space-x-6'>
          <button
            onClick={() => setCurrentPage('home')}
            className={`px-4 py-2 rounded ${
              currentPage === 'home'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:text-orange-500'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentPage('events')}
            className={`px-4 py-2 rounded ${
              currentPage === 'events'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:text-orange-500'
            }`}
          >
            Events Calendar
          </button>
          <button
            onClick={() => setCurrentPage('game-nights')}
            className={`px-4 py-2 rounded ${
              currentPage === 'game-nights'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:text-orange-500'
            }`}
          >
            Game Nights
          </button>
          <button
            onClick={() => setCurrentPage('reservations')}
            className={`px-4 py-2 rounded ${
              currentPage === 'reservations'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:text-orange-500'
            }`}
          >
            Table Reservations
          </button>
          <button
            onClick={() => setCurrentPage('contact')}
            className={`px-4 py-2 rounded ${
              currentPage === 'contact'
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:text-orange-500'
            }`}
          >
            Contact
          </button>
        </div>
        <div className='flex space-x-4'>
          <button className='px-4 py-2 text-gray-600 hover:text-orange-500'>
            Join
          </button>
          <button className='px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600'>
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  )

  // Footer Component
  const Footer = () => (
    <footer className='bg-gray-100 py-8 border-t'>
      <div className='max-w-6xl mx-auto px-6'>
        <div className='flex items-center justify-between mb-8'>
          <div className='text-2xl font-bold text-gray-800'>Logo</div>
          <div className='flex space-x-6'>
            <button
              onClick={() => setCurrentPage('events')}
              className='text-gray-600 hover:text-orange-500'
            >
              Event Calendar
            </button>
            <button
              onClick={() => setCurrentPage('game-nights')}
              className='text-gray-600 hover:text-orange-500'
            >
              Product Highlights
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className='text-gray-600 hover:text-orange-500'
            >
              Join Us
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className='text-gray-600 hover:text-orange-500'
            >
              Contact Us
            </button>
            <button className='text-gray-600 hover:text-orange-500'>
              Social Media
            </button>
          </div>
          <div className='flex space-x-4'>
            <div className='w-8 h-8 bg-gray-300 rounded'></div>
            <div className='w-8 h-8 bg-gray-300 rounded'></div>
            <div className='w-8 h-8 bg-gray-300 rounded'></div>
            <div className='w-8 h-8 bg-gray-300 rounded'></div>
            <div className='w-8 h-8 bg-gray-300 rounded'></div>
          </div>
        </div>

        <div className='text-center text-gray-600 text-sm'>
          © 2025 Local Gaming Store. All rights reserved. | Privacy Policy |
          Terms of Service | Cookies Settings
        </div>
      </div>
    </footer>
  )

  // Main App Component
  return (
    <div className='min-h-screen'>
      <Navigation />

      {currentPage === 'home' && <HomePage />}
      {currentPage === 'events' && <EventsCalendarPage />}
      {currentPage === 'event-detail' && (
        <EventDetailPage selectedEvent setCurrentPage setReservationData />
      )}
      {currentPage === 'game-nights' && <GameNightsPage />}
      {currentPage === 'reservations' && (
        <TableReservationsPage setCurrentPage />
      )}
      {currentPage === 'contact' && <ContactPage />}

      <Footer />
    </div>
  )
}

export default HomeController
