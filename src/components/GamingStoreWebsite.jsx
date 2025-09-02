import React, { useState } from 'react'
import {
  Calendar,
  Clock,
  MapPin,
  Mail,
  Phone,
  User,
  MessageCircle,
} from 'lucide-react'

const GamingStoreWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [reservationData, setReservationData] = useState({})
  const [currentMonth, setCurrentMonth] = useState(0) // 0 = January, 1 = February, etc.
  const [currentYear, setCurrentYear] = useState(2025)

  // Calendar helper functions
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay()
  }

  const navigateMonth = (direction) => {
    if (direction === 'next') {
      if (currentMonth === 11) {
        setCurrentMonth(0)
        setCurrentYear(currentYear + 1)
      } else {
        setCurrentMonth(currentMonth + 1)
      }
    } else {
      if (currentMonth === 0) {
        setCurrentMonth(11)
        setCurrentYear(currentYear - 1)
      } else {
        setCurrentMonth(currentMonth - 1)
      }
    }
  }

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear)
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear)
    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: '', isEmpty: true })
    }

    // Add actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      // Sample events for different months
      let events = []
      if (currentMonth === 0) {
        // January
        if ([1, 8, 15, 22, 29].includes(day))
          events.push({ name: 'Gaming Event', color: 'red' })
        if ([10, 17, 24, 31].includes(day))
          events.push({ name: 'MTG Tournament', color: 'blue' })
      } else if (currentMonth === 1) {
        // February
        if ([5, 12, 19, 26].includes(day))
          events.push({ name: 'Board Game Night', color: 'green' })
        if ([7, 14, 21, 28].includes(day))
          events.push({ name: 'D&D Session', color: 'purple' })
      } else if (currentMonth === 2) {
        // March
        if ([3, 10, 17, 24, 31].includes(day))
          events.push({ name: 'Card Tournament', color: 'red' })
        if ([6, 13, 20, 27].includes(day))
          events.push({ name: 'Casual Gaming', color: 'blue' })
      }

      days.push({ day, events, isEmpty: false })
    }

    return days
  }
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

  // Home Page
  const HomePage = () => (
    <div className='min-h-screen bg-gray-50'>
      {/* Explore Our Events Section */}
      <div className='bg-white py-8'>
        <div className='max-w-6xl mx-auto px-6'>
          <h2 className='text-2xl font-bold mb-6'>Explore Our Events</h2>
          <div className='space-y-4'>
            <div className='flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer'>
              <div className='w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center'>
                <Calendar className='w-4 h-4 text-orange-600' />
              </div>
              <div>
                <h3 className='font-semibold'>Reserve Seats</h3>
                <p className='text-gray-600'>
                  Secure your spot at our next event!
                </p>
              </div>
            </div>
            <div className='flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer'>
              <div className='w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center'>
                <Clock className='w-4 h-4 text-orange-600' />
              </div>
              <div>
                <h3 className='font-semibold'>Upcoming Events</h3>
                <p className='text-gray-600'>
                  Check out what's happening this week!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className='relative bg-black text-white py-20'>
        <div className='max-w-6xl mx-auto px-6 text-center'>
          <div className='mb-8'>
            <div className='text-6xl font-bold text-red-500 mb-4'>GAMES</div>
          </div>
          <h1 className='text-4xl md:text-6xl font-bold mb-6'>
            DISCOVER EXCITING EVENTS
            <br />
            AND PRODUCTS HERE!
          </h1>
          <p className='text-lg mb-8 max-w-2xl mx-auto'>
            Join us for thrilling gaming events and explore our unique in-store
            products. Stay connected and never miss out on the fun!
          </p>
          <div className='flex justify-center space-x-4'>
            <button className='px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold'>
              Learn More
            </button>
            <button className='px-8 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 font-semibold'>
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Event Highlights */}
      <div className='py-16 bg-white'>
        <div className='max-w-6xl mx-auto px-6'>
          <h2 className='text-3xl font-bold mb-8'>Event Highlights</h2>
          <p className='text-gray-600 mb-12'>
            Explore our vibrant community and exciting events!
          </p>
          <div className='grid md:grid-cols-3 gap-8'>
            <div className='bg-gray-100 rounded-lg overflow-hidden'>
              <div className='h-48 bg-gradient-to-br from-orange-400 to-red-500'></div>
              <div className='p-6'>
                <h3 className='font-semibold mb-2'>Gaming Tournament</h3>
                <p className='text-gray-600'>
                  Join our weekly gaming competitions
                </p>
              </div>
            </div>
            <div className='bg-gray-100 rounded-lg overflow-hidden'>
              <div className='h-48 bg-gradient-to-br from-blue-400 to-purple-500'></div>
              <div className='p-6'>
                <h3 className='font-semibold mb-2'>Community Night</h3>
                <p className='text-gray-600'>
                  Meet fellow gamers and make friends
                </p>
              </div>
            </div>
            <div className='bg-gray-100 rounded-lg overflow-hidden'>
              <div className='h-48 bg-gradient-to-br from-green-400 to-blue-500'></div>
              <div className='p-6'>
                <h3 className='font-semibold mb-2'>New Releases</h3>
                <p className='text-gray-600'>
                  Try the latest games before anyone else
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className='py-16 bg-black text-white'>
        <div className='max-w-6xl mx-auto px-6'>
          <div className='grid md:grid-cols-2 gap-12 items-center'>
            <div>
              <h2 className='text-sm text-orange-500 mb-2'>Discover</h2>
              <h1 className='text-4xl font-bold mb-6'>
                EXPLORE OUR FEATURED IN-STORE PRODUCTS
              </h1>
              <p className='text-gray-300 mb-8'>
                Dive into our handpicked selection of gaming essentials. Each
                product is designed to enhance your gaming experience.
              </p>
              <div className='grid grid-cols-2 gap-8 mb-8'>
                <div>
                  <h3 className='font-bold text-lg mb-2'>TOP PICKS</h3>
                  <p className='text-gray-400'>
                    Check out the latest games and accessories available
                    in-store!
                  </p>
                </div>
                <div>
                  <h3 className='font-bold text-lg mb-2'>NEW ARRIVALS</h3>
                  <p className='text-gray-400'>
                    Be the first to grab our newest gaming products!
                  </p>
                </div>
              </div>
              <div className='flex space-x-4'>
                <button className='px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600'>
                  Shop
                </button>
                <button className='px-6 py-3 border border-gray-600 text-white rounded-lg hover:bg-gray-700'>
                  Learn More
                </button>
              </div>
            </div>
            <div className='bg-gradient-to-br from-orange-500 to-red-600 rounded-lg p-8 text-center'>
              <div className='text-6xl font-bold mb-4'>MTG</div>
              <div className='text-2xl font-bold mb-2'>MAGIC THE GATHERING</div>
              <div className='text-4xl font-bold'>ARENA</div>
              <div className='mt-6'>
                <div className='w-32 h-32 bg-orange-600 rounded-full mx-auto flex items-center justify-center'>
                  <div className='w-24 h-24 bg-red-600 rounded-full'></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // Events Calendar Page
  const EventsCalendarPage = () => (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <div className='bg-black text-white py-12'>
        <div className='max-w-6xl mx-auto px-6'>
          <h1 className='text-4xl font-bold mb-4'>EXCITING GAME EVENTS</h1>
          <p className='text-gray-300'>
            Join us for thrilling gaming events and connect with fellow
            enthusiasts in our community!
          </p>
        </div>
      </div>

      {/* Weekly Events */}
      <div className='py-12 bg-purple-100'>
        <div className='max-w-6xl mx-auto px-6 text-center'>
          <h2 className='text-3xl font-bold mb-4'>WEEKLY EVENTS</h2>
          <p className='text-gray-600 mb-8'>
            Long-running events that happen every week!
          </p>

          <div className='grid md:grid-cols-3 gap-6'>
            {[
              'Sunday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ].map((day) => (
              <div key={day} className='bg-white rounded-lg p-6 shadow-sm'>
                <div className='flex items-center justify-center mb-4'>
                  <div className='w-8 h-8 border-2 border-gray-300 rounded-full'></div>
                  <h3 className='text-lg font-semibold ml-3'>{day}</h3>
                </div>
                <p className='text-gray-600 text-sm'>
                  {day === 'Sunday' &&
                    'Join us for a chill gaming session. All skill levels welcome!'}
                  {day === 'Tuesday' &&
                    'Weekly tournament night. Prizes for the winners!'}
                  {day === 'Wednesday' &&
                    'Board game night with friends and family.'}
                  {day === 'Thursday' &&
                    'Trading card game tournaments and casual play.'}
                  {day === 'Friday' && 'Friday night magic and special events.'}
                  {day === 'Saturday' &&
                    'Weekend gaming marathon. Bring your A-game!'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className='py-16 bg-black text-white'>
        <div className='max-w-6xl mx-auto px-6'>
          <h2 className='text-3xl font-bold mb-8'>UPCOMING EVENTS</h2>
          <div className='space-y-6'>
            <div className='flex items-start space-x-6'>
              <div className='w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex-shrink-0'></div>
              <div className='flex-grow'>
                <h3 className='text-xl font-bold mb-2'>
                  GAME NIGHT EXTRAVAGANZA
                </h3>
                <p className='text-orange-500 mb-2'>Sat 18 Feb 2024 - 7PM</p>
                <p className='text-gray-300'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>
            <div className='flex items-start space-x-6'>
              <div className='w-16 h-16 bg-gray-600 rounded-lg flex-shrink-0'></div>
              <div className='flex-grow'>
                <h3 className='text-xl font-bold mb-2'>MAGIC CARDS DROP</h3>
                <p className='text-orange-500 mb-2'>Sat 25 Feb 2024 - 3PM</p>
                <p className='text-gray-300'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>
            <div className='flex items-start space-x-6'>
              <div className='w-16 h-16 bg-gray-600 rounded-lg flex-shrink-0'></div>
              <div className='flex-grow'>
                <h3 className='text-xl font-bold mb-2'>EVENT TITLE HEADING</h3>
                <p className='text-orange-500 mb-2'>Sat 4 Mar 2024 - 1PM</p>
                <p className='text-gray-300'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className='py-16 bg-white'>
        <div className='max-w-6xl mx-auto px-6'>
          <div className='flex items-center justify-between mb-8'>
            <h2 className='text-2xl font-bold'>
              Table Bookings - January 2025
            </h2>
          </div>

          <div className='grid grid-cols-7 gap-1 mb-4'>
            {[
              'Sunday',
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ].map((day) => (
              <div
                key={day}
                className='p-4 text-center font-semibold bg-gray-100'
              >
                {day}
              </div>
            ))}
          </div>

          <div className='grid grid-cols-7 gap-1'>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <div
                key={day}
                className='h-24 border border-gray-200 p-2 cursor-pointer hover:bg-gray-50'
                onClick={() => {
                  setSelectedEvent({ date: `Jan ${day}, 2025` })
                  setCurrentPage('event-detail')
                }}
              >
                <div className='font-semibold'>{day}</div>
                {[1, 8, 15, 22, 29].includes(day) && (
                  <div className='text-xs bg-red-100 text-red-800 p-1 rounded mt-1'>
                    Gaming Event
                  </div>
                )}
                {[10, 17, 24, 31].includes(day) && (
                  <div className='text-xs bg-blue-100 text-blue-800 p-1 rounded mt-1'>
                    MTG Tournament
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className='text-center text-gray-600 mt-4'>
            Store is closed on Mondays!
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className='py-16 bg-black text-white'>
        <div className='max-w-4xl mx-auto px-6 text-center'>
          <h2 className='text-3xl font-bold mb-8'>JOIN OUR EXCITING EVENTS!</h2>
          <p className='text-gray-300 mb-8'>
            Ready to join the fun? Reserve your spot at our next event to
            enhance our gaming community!
          </p>
          <button
            onClick={() => setCurrentPage('reservations')}
            className='px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold'
          >
            Reserve
          </button>
          <div className='mt-8'>
            <div className='w-64 h-64 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg mx-auto'></div>
          </div>
        </div>
      </div>
    </div>
  )

  // Event Detail Page
  const EventDetailPage = () => (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <div className='bg-black text-white py-16'>
        <div className='max-w-6xl mx-auto px-6 text-center'>
          <h1 className='text-4xl font-bold mb-4'>EPIC GAME NIGHT</h1>
          <p className='text-gray-300 mb-8'>
            Join us for an unforgettable evening filled with games, camaraderie,
            and fun challenges!
          </p>
          <div className='text-2xl font-bold mb-2'>
            {selectedEvent?.date || 'Sat 18 Feb'}
          </div>
          <div className='text-lg'>19 Spots left</div>

          {/* Countdown Timer */}
          <div className='flex justify-center space-x-8 mt-8 text-center'>
            <div>
              <div className='text-3xl font-bold'>45</div>
              <div className='text-gray-400'>Days</div>
            </div>
            <div>
              <div className='text-3xl font-bold'>12</div>
              <div className='text-gray-400'>Hours</div>
            </div>
            <div>
              <div className='text-3xl font-bold'>44</div>
              <div className='text-gray-400'>Mins</div>
            </div>
            <div>
              <div className='text-3xl font-bold'>29</div>
              <div className='text-gray-400'>Secs</div>
            </div>
          </div>

          <div className='mt-8'>
            <input
              type='email'
              placeholder='Enter your email'
              className='px-4 py-2 rounded-l-lg text-black w-64'
            />
            <button
              onClick={() => {
                setReservationData({
                  event: 'Epic Game Night',
                  date: selectedEvent?.date || 'Sat 18 Feb',
                })
                setCurrentPage('reservations')
              }}
              className='px-6 py-2 bg-orange-500 rounded-r-lg hover:bg-orange-600'
            >
              See my spot
            </button>
          </div>
          <p className='text-sm text-gray-400 mt-2'>
            We promise we won't add you to any mailing list - just let us know
            you're interested!
          </p>
        </div>
      </div>

      {/* Introduction */}
      <div className='py-16 bg-white'>
        <div className='max-w-4xl mx-auto px-6'>
          <h2 className='text-3xl font-bold mb-6'>INTRODUCTION</h2>
          <p className='text-gray-700 mb-6'>
            Ut enim ad minim veniam lorem ipsum dolor sit amet. Vel illum
            suspendisse mauris elementum laoreet sed vestibulum nibs. Rhoncus
            massa mauris, sit et. Tellus placerat lorem urna velit mauris
            consectetur bibendum nisl molestie eget et consequat.
          </p>
          <p className='text-gray-700 mb-8'>
            Eget quis mi lorem placerat tempor fugit et potenti mauris sit
            molestie, molestie mauris eget magna auctor sapien mauris placerat
            tellus lorem praesent vitam. Quam at tellus erat ut justo sed et et
            phasellus ipsum sodales mi lobortis tellus luctus dolor quam mattis
            posuere in tortor proin rutbor elit eget.
          </p>

          {/* Magic Arena Image Placeholder */}
          <div className='bg-gradient-to-br from-orange-500 to-red-600 rounded-lg p-8 mb-8'>
            <div className='text-center text-white'>
              <div className='text-2xl font-bold mb-2'>MAGIC THE GATHERING</div>
              <div className='text-4xl font-bold'>ARENA</div>
              <div className='mt-4 text-sm'>Image credits goes here</div>
            </div>
          </div>

          <div className='space-y-4 text-gray-700 text-sm'>
            <p className='font-bold'>
              QUIICULUS ENIM AT AUCTOR URNA SED ANTE MILLA ALIQUET TELLUS LIBERO
              MAURIS. LOREM VENENATIS LOREM DOLOR SIT NIBH A AMET PELLENTESQUE
              VULPUTATE LIGULA VEL TELLUS NE MAURIS DOLOR AT TELLUS LOREM
              PRAESENT MAURIS ALIQUAM SAGITTIS VITAE RUTRUM DUIS IPSUM EGET NEC
              AMET EGESTAS PHASELLUS URNA MAURIS VARIUM EU SODALES DOLOR IN
              LOREM.
            </p>

            <p>
              Ulla vita ut pharetra vel mauris. Phasellus et arcu ullamcorper
              bibendum ute fermentum eros dignissim fugebus amet rutrum
              conseqauat nisl. Aliquam tempus elit vel mauris vhuis ut.
              Vestibulum bibendum tellus rutrum posuere dui amet dapibus
              fringilla. Cursus futura condimentum lorem adipiscing vel elit et.
              Rutrum nisl, sollicitudin rutrum lobortis bibendum tellus tempor
              lacus. elit aliquam consequat vel mauris at vitae dolor laoreet.
              Ut et scelerisque ligula placerat. Dolor lorem, eget ruttur lectus
              ut honcol pharetra, pellentey,
            </p>

            <p>
              Ipsum qui molestie molour quam rutrum. Odareris nisl placerat in
              tellus mauris. Non pellentesque congue sapir consectetur cursus
              turpis. Sagittis aliter lorem tempor ut dolor. Duis ut sit tellus
              mauris elit ipsum lobortis finibus rutrum lorem consectetur
              tellus. Tempor.
            </p>

            <p>
              Tristique vitae pellentesque elementis vitibus elit vel mauris
              rutrum. Blandit vitae, pharetera adipiscing mauris fugiat placerat
              amet mauris vitae pellentesque rutrum. Oeqctur ut tempor lorem
              tempor, dolorem quer nisl quam rutrum tempor bibendum mauris.
              Auctor placerat mauris consectetur vel. Lorem quam ipsam mauris
              rutrum lorem adipiscing.
            </p>
          </div>

          <h3 className='text-2xl font-bold mt-8 mb-4'>CONCLUSION</h3>
          <p className='text-gray-700'>
            Mauris amet consequat ut cursus, adipiscing elit vel lorem. Tellus
            ut scelerisque vel ultricies rutrum. Duis sit et vel non leo mauris
            elt, eget neque. Egestas lorem et consequatat mauris. Phat et ut
            condumentum arlci ut duis ipsum bibendum. Quam posuere lorem mauris
            tellus tempor elit, consectetur ligulae ut. Nulla rutrum. Ut et vel
            tempus. Phat et scelerisque mauris sollicitudin sed malesuada
            consequat.
          </p>
        </div>
      </div>
    </div>
  )

  // Game Nights Page (Placeholder)
  const GameNightsPage = () => (
    <div className='min-h-screen bg-gray-50 py-16'>
      <div className='max-w-6xl mx-auto px-6 text-center'>
        <h1 className='text-4xl font-bold mb-8'>Game Nights</h1>
        <p className='text-gray-600 mb-8'>
          Join us for regular gaming sessions and tournaments!
        </p>
        <div className='grid md:grid-cols-3 gap-8'>
          <div className='bg-white p-6 rounded-lg shadow'>
            <h3 className='text-xl font-bold mb-4'>Weekly MTG</h3>
            <p className='text-gray-600'>
              Every Friday 7PM - Magic: The Gathering tournaments
            </p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow'>
            <h3 className='text-xl font-bold mb-4'>Board Game Night</h3>
            <p className='text-gray-600'>
              Every Wednesday 6PM - Casual board gaming
            </p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow'>
            <h3 className='text-xl font-bold mb-4'>D&D Sessions</h3>
            <p className='text-gray-600'>
              Every Saturday 2PM - Ongoing campaigns
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  // Table Reservations Page
  const TableReservationsPage = () => {
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      topic: '',
      describes: '',
      message: '',
      agreeToTerms: false,
    })

    const handleInputChange = (e) => {
      const { name, value, type, checked } = e.target
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }))
    }

    const handleSubmit = (e) => {
      e.preventDefault()
      console.log('Form submitted:', formData)
      alert('Table reservation submitted successfully!')
    }

    return (
      <div className='min-h-screen bg-gray-50'>
        {/* Hero */}
        <div className='bg-black text-white py-12'>
          <div className='max-w-6xl mx-auto px-6'>
            <h1 className='text-4xl font-bold mb-4'>RESERVE YOUR TABLE</h1>
            <p className='text-gray-300'>
              Eager to join the fun? Reserve your table now and secure your spot
              for an unforgettable gaming experience!
            </p>
          </div>
        </div>

        {/* Form */}
        <div className='py-16'>
          <div className='max-w-2xl mx-auto px-6'>
            <div className='text-center mb-8'>
              <h2 className='text-sm text-orange-500 mb-2'>Reserve</h2>
              <h1 className='text-3xl font-bold mb-4'>GET IN TOUCH</h1>
              <p className='text-gray-600'>
                Fill out the form to reserve your table.
              </p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    First Name
                  </label>
                  <input
                    type='text'
                    name='firstName'
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                    required
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Last Name
                  </label>
                  <input
                    type='text'
                    name='lastName'
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                    required
                  />
                </div>
              </div>

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Email
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleInputChange}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                    required
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Phone Number
                  </label>
                  <input
                    type='tel'
                    name='phone'
                    value={formData.phone}
                    onChange={handleInputChange}
                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                    required
                  />
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Select a Topic
                </label>
                <select
                  name='topic'
                  value={formData.topic}
                  onChange={handleInputChange}
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                  required
                >
                  <option value=''>Select one...</option>
                  <option value='table-reservation'>Table Reservation</option>
                  <option value='event-inquiry'>Event Inquiry</option>
                  <option value='general'>General Question</option>
                </select>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  What describes you best?
                </label>
                <div className='grid grid-cols-2 gap-4'>
                  {[
                    'Option One',
                    'Option Two',
                    'Option Three',
                    'Option Four',
                    'Option Five',
                    'Other',
                  ].map((option) => (
                    <label key={option} className='flex items-center'>
                      <input
                        type='radio'
                        name='describes'
                        value={option}
                        checked={formData.describes === option}
                        onChange={handleInputChange}
                        className='mr-2'
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Message
                </label>
                <textarea
                  name='message'
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  placeholder='Type your message...'
                  className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent'
                ></textarea>
              </div>

              <div className='flex items-center'>
                <input
                  type='checkbox'
                  name='agreeToTerms'
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className='mr-2'
                  required
                />
                <label className='text-sm text-gray-700'>
                  I agree to the Terms
                </label>
              </div>

              <div className='text-center'>
                <button
                  type='submit'
                  className='px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold'
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* FAQs */}
        <div className='py-16 bg-black text-white'>
          <div className='max-w-4xl mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-8'>FAQS</h2>
            <p className='text-center text-gray-300 mb-12'>
              Here are some common questions about reserving tables for our
              events.
            </p>

            <div className='space-y-6'>
              <div className='border-b border-gray-700 pb-6'>
                <h3 className='text-xl font-semibold mb-3'>
                  How do I reserve?
                </h3>
                <p className='text-gray-300'>
                  To reserve a table, visit our event calendar. Select the event
                  you want to attend and fill out the reservation form. Make
                  sure to submit your request ahead of time to secure your spot.
                </p>
              </div>

              <div className='border-b border-gray-700 pb-6'>
                <h3 className='text-xl font-semibold mb-3'>
                  Can I cancel reservations?
                </h3>
                <p className='text-gray-300'>
                  Yes, you can cancel your reservation. Please notify us at
                  least 24 hours in advance. This allows us to accommodate other
                  guests.
                </p>
              </div>

              <div className='border-b border-gray-700 pb-6'>
                <h3 className='text-xl font-semibold mb-3'>
                  Are there any fees?
                </h3>
                <p className='text-gray-300'>
                  There are no fees for reserving a table at our events.
                  However, we encourage you to make a purchase during your
                  visit. This helps support our store and events.
                </p>
              </div>

              <div className='border-b border-gray-700 pb-6'>
                <h3 className='text-xl font-semibold mb-3'>
                  What if I'm late?
                </h3>
                <p className='text-gray-300'>
                  If you arrive late, your reservation may be held for a short
                  period. However, we cannot guarantee your table if you are
                  significantly delayed. Please call us if you expect to arrive
                  late.
                </p>
              </div>

              <div>
                <h3 className='text-xl font-semibold mb-3'>
                  Can I bring friends?
                </h3>
                <p className='text-gray-300'>
                  Absolutely! You are welcome to bring friends to join you at
                  your reserved table. Just make sure to indicate the number of
                  guests when making your reservation.
                </p>
              </div>
            </div>

            <div className='text-center mt-12'>
              <h3 className='text-2xl font-bold mb-4'>STILL HAVE QUESTIONS?</h3>
              <p className='text-gray-300 mb-6'>We're here to help!</p>
              <button
                onClick={() => setCurrentPage('contact')}
                className='px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600'
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        {/* Table Availability Display */}
        <div className='py-16 bg-white'>
          <div className='max-w-4xl mx-auto px-6'>
            <h2 className='text-2xl font-bold text-center mb-8'>
              Jan 19, 2025
            </h2>

            <div className='grid grid-cols-4 gap-4 mb-8'>
              <div className='text-center font-semibold'>Table A</div>
              <div className='text-center font-semibold'>Table B</div>
              <div className='text-center font-semibold'>Table C</div>
              <div className='text-center font-semibold'>Table D</div>
            </div>

            {/* Time Slots */}
            <div className='space-y-4'>
              {['12pm - 3pm', '12pm - 3pm', '12pm - 3pm'].map(
                (timeSlot, slotIndex) => (
                  <div
                    key={slotIndex}
                    className='grid grid-cols-5 gap-4 items-center'
                  >
                    <div className='font-semibold text-gray-700'>
                      {timeSlot}
                    </div>
                    <div className='bg-green-400 text-center p-4 rounded-lg'>
                      <div className='font-semibold text-white'>AVAILABLE</div>
                      <button className='mt-2 px-4 py-1 bg-white text-green-600 rounded text-sm hover:bg-gray-100'>
                        Reserve Table
                      </button>
                    </div>
                    <div
                      className={`text-center p-4 rounded-lg ${
                        (slotIndex === 0 && 'bg-red-400') ||
                        (slotIndex === 1 && 'bg-red-400') ||
                        'bg-green-400'
                      }`}
                    >
                      <div className='font-semibold text-white'>
                        {(slotIndex === 0 && 'BOOKED') ||
                          (slotIndex === 1 && 'BOOKED') ||
                          'AVAILABLE'}
                      </div>
                      {slotIndex === 0 || slotIndex === 1 ? null : (
                        <button className='mt-2 px-4 py-1 bg-white text-green-600 rounded text-sm hover:bg-gray-100'>
                          Reserve Table
                        </button>
                      )}
                    </div>
                    <div className='bg-green-400 text-center p-4 rounded-lg'>
                      <div className='font-semibold text-white'>AVAILABLE</div>
                      <button className='mt-2 px-4 py-1 bg-white text-green-600 rounded text-sm hover:bg-gray-100'>
                        Reserve Table
                      </button>
                    </div>
                    <div className='bg-green-400 text-center p-4 rounded-lg'>
                      <div className='font-semibold text-white'>AVAILABLE</div>
                      <button className='mt-2 px-4 py-1 bg-white text-green-600 rounded text-sm hover:bg-gray-100'>
                        Reserve Table
                      </button>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Contact Page
  const ContactPage = () => (
    <div className='min-h-screen bg-gray-50'>
      {/* Contact Info */}
      <div className='py-16'>
        <div className='max-w-6xl mx-auto px-6'>
          <div className='grid md:grid-cols-3 gap-12 text-center'>
            <div>
              <div className='w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4'>
                <Mail className='w-8 h-8 text-gray-600' />
              </div>
              <h3 className='text-xl font-bold mb-4'>EMAIL</h3>
              <p className='text-gray-600 mb-4'>
                For inquiries, please reach out to us via email.
              </p>
              <p className='font-semibold'>info@gamingstore.com</p>
            </div>

            <div>
              <div className='w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4'>
                <Phone className='w-8 h-8 text-gray-600' />
              </div>
              <h3 className='text-xl font-bold mb-4'>PHONE</h3>
              <p className='text-gray-600 mb-4'>
                Call us for more information or assistance.
              </p>
              <p className='font-semibold'>+1 (555) 123-4567</p>
            </div>

            <div>
              <div className='w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4'>
                <MapPin className='w-8 h-8 text-gray-600' />
              </div>
              <h3 className='text-xl font-bold mb-4'>OFFICE</h3>
              <p className='text-gray-600 mb-4'>
                Visit us at our physical location for events and more.
              </p>
              <p className='font-semibold'>
                456 Gaming Ave, Sydney NSW 2000 AU
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className='py-16 bg-black text-white'>
        <div className='max-w-4xl mx-auto px-6'>
          <h2 className='text-3xl font-bold text-center mb-8'>FAQS</h2>
          <p className='text-center text-gray-300 mb-12'>
            Find answers to common questions about contacting us and our store
            operations.
          </p>

          <div className='space-y-8'>
            <div>
              <h3 className='text-xl font-semibold mb-3'>How can I contact?</h3>
              <p className='text-gray-300'>
                You can reach us via phone at (555) 123-4567 or send us an email
                at info@gamingstore.com. Our team is available during store
                hours to assist you. We also encourage you to visit us in person
                for immediate assistance.
              </p>
            </div>

            <div>
              <h3 className='text-xl font-semibold mb-3'>
                What are store hours?
              </h3>
              <p className='text-gray-300'>
                We are open Monday through Saturday from 10 AM to 8 PM and
                Sunday from 12 PM to 6 PM. Please check our website for any
                holiday hours. We look forward to seeing you!
              </p>
            </div>

            <div>
              <h3 className='text-xl font-semibold mb-3'>
                Can I reserve a table?
              </h3>
              <p className='text-gray-300'>
                Yes, you can reserve a table for our events through the event
                calendar on our website. Simply select the event and follow the
                prompts to secure your spot. Reservations are subject to
                availability.
              </p>
            </div>

            <div>
              <h3 className='text-xl font-semibold mb-3'>
                Do you host events?
              </h3>
              <p className='text-gray-300'>
                Absolutely! We host a variety of gaming events, including
                tournaments and game nights. Check our event calendar for
                upcoming events and details on how to participate. We love
                bringing the community together!
              </p>
            </div>

            <div>
              <h3 className='text-xl font-semibold mb-3'>
                How to suggest events?
              </h3>
              <p className='text-gray-300'>
                You can suggest events by filling out the form available on our
                website. We welcome all ideas and strive to accommodate
                community interests. Your input helps us create a vibrant gaming
                atmosphere!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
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
      {currentPage === 'event-detail' && <EventDetailPage />}
      {currentPage === 'game-nights' && <GameNightsPage />}
      {currentPage === 'reservations' && <TableReservationsPage />}
      {currentPage === 'contact' && <ContactPage />}

      <Footer />
    </div>
  )
}

export default GamingStoreWebsite
