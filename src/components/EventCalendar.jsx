import { useState } from 'react'
import Calendar from './Calendar'

const EventsCalendarPage = (setCurrentPage, setSelectedEvent) => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1)) // January 2025

  const navigate = (page, eventData = null) => {
    setCurrentPage('events')
    if (eventData) setSelectedEvent(eventData)

    // Update browser URL and history
    const url = page === 'home' ? '/' : `/${page}`
    window.history.pushState({ page, eventData }, '', url)
  }

  const navigateWithEvent = (page, eventData) => {
    navigate(page, eventData)
  }

  // Helper functions for calendar
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const getMonthName = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }

  const navigateMonth = (direction) => {
    setCurrentDate((prevDate) => {
      const newDate = new Date(prevDate)
      newDate.setMonth(newDate.getMonth() + direction)
      return newDate
    })
  }

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)
    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }

  const hasEvent = (day) => {
    if (!day) return false
    // Sample event logic - you can customize this
    const events = {
      0: {
        // January
        1: 'Gaming Event',
        8: 'Gaming Event',
        15: 'Gaming Event',
        22: 'Gaming Event',
        29: 'Gaming Event',
        10: 'MTG Tournament',
        17: 'MTG Tournament',
        24: 'MTG Tournament',
        31: 'MTG Tournament',
      },
      1: {
        // February
        5: 'Gaming Event',
        12: 'MTG Tournament',
        19: 'Gaming Event',
        26: 'Board Game Night',
      },
      2: {
        // March
        7: 'Spring Tournament',
        14: 'Gaming Event',
        21: 'MTG Championship',
        28: 'Community Night',
      },
    }

    const monthEvents = events[currentDate.getMonth()] || {}
    return monthEvents[day]
  }

  return (
    <div style={{ minHeight: '100vh' }} className='bg-light'>
      {/* Bootstrap CSS */}
      <link
        href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css'
        rel='stylesheet'
      />

      {/* Hero Section */}
      <div className='bg-dark text-white py-5'>
        <div className='container py-4'>
          <h1 className='display-2 fw-bold mb-4'>EXCITING GAME EVENTS</h1>
          <p className='lead text-light'>
            Join us for thrilling gaming events and connect with fellow
            enthusiasts in our community!
          </p>
        </div>
      </div>

      {/* Weekly Events */}
      <div className='py-5' style={{ backgroundColor: '#e9d5ff' }}>
        <div className='container'>
          <div className='text-center'>
            <h2 className='display-4 fw-bold mb-4'>WEEKLY EVENTS</h2>
            <p className='text-muted mb-5 lead'>
              Long-running events that happen every week!
            </p>

            <div className='row g-4'>
              {[
                {
                  day: 'Sunday',
                  desc: 'Join us for a chill gaming session. All skill levels welcome!',
                },
                {
                  day: 'Tuesday',
                  desc: 'Weekly tournament night. Prizes for the winners!',
                },
                {
                  day: 'Wednesday',
                  desc: 'Board game night with friends and family.',
                },
                {
                  day: 'Thursday',
                  desc: 'Trading card game tournaments and casual play.',
                },
                {
                  day: 'Friday',
                  desc: 'Friday night magic and special events.',
                },
                {
                  day: 'Saturday',
                  desc: 'Weekend gaming marathon. Bring your A-game!',
                },
              ].map(({ day, desc }) => (
                <div key={day} className='col-md-6 col-lg-4'>
                  <div className='card h-100 border-0 shadow-sm'>
                    <div className='card-body p-4'>
                      <div className='d-flex align-items-center justify-content-center mb-3'>
                        <div
                          className='border border-2 border-secondary rounded-circle me-3'
                          style={{ width: '2rem', height: '2rem' }}
                        ></div>
                        <h3 className='card-title h5 fw-semibold mb-0'>
                          {day}
                        </h3>
                      </div>
                      <p className='card-text text-muted small'>{desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className='bg-dark text-white py-5'>
        <div className='container py-4'>
          <h2 className='display-4 fw-bold mb-5'>UPCOMING EVENTS</h2>

          <div className='d-flex flex-column gap-4'>
            <div className='d-flex align-items-start'>
              <div
                className='flex-shrink-0 rounded me-4'
                style={{
                  width: '4rem',
                  height: '4rem',
                  background:
                    'linear-gradient(135deg, #fd7e14 0%, #dc3545 100%)',
                }}
              ></div>
              <div className='flex-grow-1'>
                <h3 className='h3 fw-bold mb-2'>GAME NIGHT EXTRAVAGANZA</h3>
                <p className='text-warning mb-2'>Sat 18 Feb 2024 - 7PM</p>
                <p className='text-light-emphasis mb-0'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>

            <div className='d-flex align-items-start'>
              <div
                className='bg-secondary rounded flex-shrink-0 me-4'
                style={{ width: '4rem', height: '4rem' }}
              ></div>
              <div className='flex-grow-1'>
                <h3 className='h3 fw-bold mb-2'>MAGIC CARDS DROP</h3>
                <p className='text-warning mb-2'>Sat 25 Feb 2024 - 3PM</p>
                <p className='text-light-emphasis mb-0'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>

            <div className='d-flex align-items-start'>
              <div
                className='bg-secondary rounded flex-shrink-0 me-4'
                style={{ width: '4rem', height: '4rem' }}
              ></div>
              <div className='flex-grow-1'>
                <h3 className='h3 fw-bold mb-2'>EVENT TITLE HEADING</h3>
                <p className='text-warning mb-2'>Sat 4 Mar 2024 - 1PM</p>
                <p className='text-light-emphasis mb-0'>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <Calendar />

      {/* CTA Section */}
      <div className='bg-dark text-white py-5'>
        <div className='container py-4'>
          <div className='row justify-content-center'>
            <div className='col-lg-8 text-center'>
              <h2 className='display-4 fw-bold mb-5'>
                JOIN OUR EXCITING EVENTS!
              </h2>
              <p className='text-light-emphasis mb-5 lead'>
                Ready to join the fun? Reserve your spot at our next event to
                enhance our gaming community!
              </p>
              <button
                onClick={() => setCurrentPage('reservations')}
                className='btn btn-warning btn-lg fw-semibold px-5 py-3 mb-5'
              >
                Reserve
              </button>
              <div className='d-flex justify-content-center'>
                <div
                  className='rounded'
                  style={{
                    width: '16rem',
                    height: '16rem',
                    background:
                      'linear-gradient(135deg, #fd7e14 0%, #dc3545 100%)',
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventsCalendarPage
