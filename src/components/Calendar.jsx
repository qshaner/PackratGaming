import { Button } from 'bootstrap'
import React, { useState, useMemo } from 'react'
import { CloseButton } from 'react-bootstrap'

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [showForm, setShowForm] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    time: '',
    description: '',
  })

  // Mock database events - replace with your actual database integration
  const [events, setEvents] = useState({
    '2025-08-01': [
      {
        id: 1,
        title: 'Team Meeting',
        time: '10:00 AM',
        description: 'Weekly standup',
      },
    ],
    '2025-08-02': [
      {
        id: 2,
        title: 'Game Night Extravaganza',
        time: '7:00 PM',
        description: 'Join us for an exciting evening',
      },
    ],
    '2025-08-08': [
      {
        id: 3,
        title: 'Workshop',
        time: '2:00 PM',
        description: 'Learning session',
      },
    ],
    '2025-08-09': [
      {
        id: 4,
        title: 'Tournament',
        time: '6:00 PM',
        description: 'Weekly tournament',
      },
    ],
    '2025-08-15': [
      {
        id: 5,
        title: 'Magic Cards Drop',
        time: '5:00 PM',
        description: 'New cards available',
      },
    ],
    '2025-08-22': [
      {
        id: 6,
        title: 'Community Event',
        time: '3:00 PM',
        description: 'Community gathering',
      },
      {
        id: 7,
        title: 'Special Tournament',
        time: '1:00 PM',
        description: 'Prize tournament',
      },
      {
        id: 8,
        title: 'Workshop Session',
        time: '4:00 PM',
        description: 'Learning workshop',
      },
      {
        id: 9,
        title: 'Networking Event',
        time: '6:00 PM',
        description: 'Professional networking',
      },
      {
        id: 10,
        title: 'Game Night',
        time: '8:00 PM',
        description: 'Evening games',
      },
      {
        id: 11,
        title: 'Strategy Session',
        time: '2:00 PM',
        description: 'Planning meeting',
      },
    ],
    '2025-08-23': [
      {
        id: 12,
        title: 'Special Tournament',
        time: '1:00 PM',
        description: 'Prize tournament',
      },
    ],
    '2025-08-29': [
      {
        id: 13,
        title: 'Monthly Meetup',
        time: '4:00 PM',
        description: 'Monthly community meetup',
      },
    ],
    '2025-08-31': [
      {
        id: 14,
        title: 'Event Title Heading',
        time: '6:00 PM',
        description: 'Special monthly event',
      },
    ],
  })

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const formatDateKey = (year, month, day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(
      day,
    ).padStart(2, '0')}`
  }

  const getEventsForDate = (year, month, day) => {
    const dateKey = formatDateKey(year, month, day)
    return events[dateKey] || []
  }

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)

    const days = []

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDate(year, month, day)
      days.push({
        day,
        events: dayEvents,
        dateKey: formatDateKey(year, month, day),
        hasEvents: dayEvents.length > 0,
      })
    }

    // Fill remaining cells to make complete weeks
    while (days.length < 42) {
      days.push(null)
    }

    return days
  }, [currentDate, events])

  const navigateMonth = (direction) => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + direction,
        1,
      ),
    )
  }

  const handleDayClick = (dayData) => {
    if (dayData) {
      setSelectedDate(dayData.dateKey)
      setShowForm(true)
    }
  }

  const handleFormSubmit = () => {
    if (formData.title.trim()) {
      const newEvent = {
        id: Date.now(),
        title: formData.title,
        time: formData.time,
        description: formData.description,
      }

      setEvents((prev) => ({
        ...prev,
        [selectedDate]: [...(prev[selectedDate] || []), newEvent],
      }))

      setFormData({ title: '', time: '', description: '' })
      setShowForm(false)
    }
  }

  const monthNames = [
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

  const dayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ]

  return (
    <div className='container mt-5'>
      <div className='row justify-content-center'>
        <div
          className={
            selectedDate &&
            events[selectedDate] &&
            events[selectedDate].length > 0
              ? 'col-lg-8'
              : 'col-lg-12'
          }
        >
          {/* Calendar Header */}
          <div className='calendar-header mb-4 text-center'>
            <h2 className='calendar-title'>Table Bookings</h2>
            <div className='month-navigation d-flex justify-content-between align-items-center mt-3'>
              <button
                className='btn btn-link nav-arrow p-0'
                onClick={() => navigateMonth(-1)}
              >
                &#8249;
              </button>
              <h3 className='month-year mb-0'>
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <button
                className='btn btn-link nav-arrow p-0'
                onClick={() => navigateMonth(1)}
              >
                &#8250;
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className='calendar-container'>
            {/* Day Headers */}
            <div className='calendar-header-row'>
              {dayNames.map((day) => (
                <div key={day} className='day-header'>
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className='calendar-grid'>
              {calendarDays.map((dayData, index) => (
                <div
                  key={index}
                  className={`calendar-cell ${
                    dayData ? 'active-day' : 'inactive-day'
                  } ${dayData?.hasEvents ? 'has-events' : ''}`}
                  onClick={() => handleDayClick(dayData)}
                >
                  {dayData && (
                    <>
                      <div className='day-number'>{dayData.day}</div>
                      {dayData.hasEvents && (
                        <div className='event-block'>
                          {dayData.events.slice(0, 4).map((event) => (
                            <div key={event.id} className='event-title'>
                              {event.title}
                            </div>
                          ))}
                          {dayData.events.length > 4 && (
                            <div className='more-events'>
                              +{dayData.events.length - 4} More...
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className='calendar-footer text-center mt-3'>
            <small className='text-muted'>Store is closed on Mondays!</small>
          </div>
        </div>

        {/* Side Panel for Form */}
        <div className='col-lg-4'>
          {selectedDate &&
            events[selectedDate] &&
            events[selectedDate].length > 0 && (
              <div className='card'>
                <div className='card-header bg-info text-white d-flex align-items-center'>
                  <h6 className='mb-0 flex-grow-1'>
                    Events for {selectedDate}
                  </h6>
                  <CloseButton onClick={() => setSelectedDate(null)} />
                </div>
                <div className='card-body'>
                  {events[selectedDate].map((event) => (
                    <div
                      key={event.id}
                      className='border-bottom pb-2 mb-2 last-child-no-border'
                    >
                      <div className='fw-bold'>{event.title}</div>
                      {event.time && (
                        <div className='text-muted small'>
                          Time: {event.time}
                        </div>
                      )}
                      {event.description && (
                        <div className='small'>{event.description}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>

      {/* Modal for Adding Events */}
      {showForm && (
        <div className='modal-overlay' onClick={() => setShowForm(false)}>
          <div className='modal-content' onClick={(e) => e.stopPropagation()}>
            <div className='modal-header'>
              <h5 className='modal-title'>Add Event for {selectedDate}</h5>
              <button className='btn-close' onClick={() => setShowForm(false)}>
                ×
              </button>
            </div>
            <div className='modal-body'>
              <div className='mb-3'>
                <label className='form-label'>Event Title *</label>
                <input
                  type='text'
                  className='form-control'
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder='Enter event title'
                />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Time</label>
                <input
                  type='time'
                  className='form-control'
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Description</label>
                <textarea
                  className='form-control'
                  rows='3'
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder='Event description'
                />
              </div>
            </div>
            <div className='modal-footer'>
              <button className='btn btn-primary' onClick={handleFormSubmit}>
                Add Event
              </button>
              <button
                className='btn btn-secondary'
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .calendar-title {
          font-size: 1.8rem;
          font-weight: bold;
          color: #333;
          margin-bottom: 0;
        }

        .month-year {
          font-size: 1.5rem;
          font-weight: 600;
          color: #333;
          min-width: 200px;
        }

        .nav-arrow {
          font-size: 2rem;
          color: #666;
          text-decoration: none;
          border: none;
          background: none;
          padding: 0 15px;
        }

        .nav-arrow:hover {
          color: #333;
        }

        .calendar-container {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .calendar-header-row {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          background: #f8f9fa;
          border-bottom: 1px solid #dee2e6;
        }

        .day-header {
          padding: 15px 8px;
          text-align: center;
          font-weight: 600;
          color: #495057;
          font-size: 0.9rem;
          border-right: 1px solid #dee2e6;
        }

        .day-header:last-child {
          border-right: none;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          grid-template-rows: repeat(6, 1fr);
        }

        .calendar-cell {
          min-height: 120px;
          border-right: 1px solid #dee2e6;
          border-bottom: 1px solid #dee2e6;
          padding: 8px;
          position: relative;
          background: white;
        }

        .calendar-cell:nth-child(7n) {
          border-right: none;
        }

        .calendar-cell.active-day {
          cursor: pointer;
        }

        .calendar-cell.active-day:hover {
          background-color: #f8f9fa;
        }

        .calendar-cell.inactive-day {
          background-color: #fafafa;
        }

        .day-number {
          font-size: 1.1rem;
          font-weight: 500;
          color: #333;
          margin-bottom: 5px;
        }

        .calendar-cell.has-events {
          background-color: #e8d5d5 !important;
        }

        .calendar-cell.has-events:hover {
          background-color: #ddc7c7 !important;
        }

        .event-block {
          position: absolute;
          top: 30px;
          left: 8px;
          right: 8px;
          bottom: 8px;
          background-color: #c4999a;
          border-radius: 4px;
          padding: 4px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .event-title {
          font-size: 11px;
          color: white;
          font-weight: 500;
          line-height: 1.2;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin-bottom: 2px;
        }

        .calendar-footer {
          margin-top: 20px;
          padding: 10px 0;
        }

        .last-child-no-border:last-child {
          border-bottom: none !important;
          margin-bottom: 0 !important;
          padding-bottom: 0 !important;
        }

        @media (max-width: 768px) {
          .calendar-cell {
            min-height: 80px;
            padding: 4px;
          }

          .day-header {
            padding: 10px 4px;
            font-size: 0.8rem;
          }

          .event-title {
            font-size: 10px;
          }

          .month-year {
            font-size: 1.2rem;
            min-width: 150px;
          }
        }
      `}</style>
    </div>
  )
}

export default Calendar
