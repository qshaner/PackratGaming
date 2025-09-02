import React, { useState } from 'react'

// Table Reservations Page - Bootstrap Version
const TableReservationsPage = (setCurrentPage) => {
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
    <div className='min-vh-100 bg-light'>
      {/* Bootstrap CSS CDN */}
      <link
        href='https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css'
        rel='stylesheet'
      />

      {/* Hero Section */}
      <div className='bg-dark text-white py-5'>
        <div className='container'>
          <div className='row'>
            <div className='col-12'>
              <h1 className='display-4 fw-bold mb-4'>RESERVE YOUR TABLE</h1>
              <p className='text-light opacity-75'>
                Eager to join the fun? Reserve your table now and secure your
                spot for an unforgettable gaming experience!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className='py-5'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-lg-8'>
              <div className='text-center mb-5'>
                <h2 className='text-warning small mb-2'>Reserve</h2>
                <h1 className='h2 fw-bold mb-4'>GET IN TOUCH</h1>
                <p className='text-muted'>
                  Fill out the form to reserve your table.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className='row mb-3'>
                  <div className='col-md-6 mb-3'>
                    <label className='form-label fw-medium'>First Name</label>
                    <input
                      type='text'
                      name='firstName'
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className='form-control'
                      style={{ borderColor: '#dee2e6', borderRadius: '0.5rem' }}
                      required
                    />
                  </div>
                  <div className='col-md-6 mb-3'>
                    <label className='form-label fw-medium'>Last Name</label>
                    <input
                      type='text'
                      name='lastName'
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className='form-control'
                      style={{ borderColor: '#dee2e6', borderRadius: '0.5rem' }}
                      required
                    />
                  </div>
                </div>

                <div className='row mb-3'>
                  <div className='col-md-6 mb-3'>
                    <label className='form-label fw-medium'>Email</label>
                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleInputChange}
                      className='form-control'
                      style={{ borderColor: '#dee2e6', borderRadius: '0.5rem' }}
                      required
                    />
                  </div>
                  <div className='col-md-6 mb-3'>
                    <label className='form-label fw-medium'>Phone Number</label>
                    <input
                      type='tel'
                      name='phone'
                      value={formData.phone}
                      onChange={handleInputChange}
                      className='form-control'
                      style={{ borderColor: '#dee2e6', borderRadius: '0.5rem' }}
                      required
                    />
                  </div>
                </div>

                <div className='mb-3'>
                  <label className='form-label fw-medium'>Select a Topic</label>
                  <select
                    name='topic'
                    value={formData.topic}
                    onChange={handleInputChange}
                    className='form-select'
                    style={{ borderColor: '#dee2e6', borderRadius: '0.5rem' }}
                    required
                  >
                    <option value=''>Select one...</option>
                    <option value='table-reservation'>Table Reservation</option>
                    <option value='event-inquiry'>Event Inquiry</option>
                    <option value='general'>General Question</option>
                  </select>
                </div>

                <div className='mb-3'>
                  <label className='form-label fw-medium'>
                    What describes you best?
                  </label>
                  <div className='row'>
                    {[
                      'Option One',
                      'Option Two',
                      'Option Three',
                      'Option Four',
                      'Option Five',
                      'Other',
                    ].map((option) => (
                      <div key={option} className='col-6 mb-2'>
                        <div className='form-check'>
                          <input
                            className='form-check-input'
                            type='radio'
                            name='describes'
                            value={option}
                            checked={formData.describes === option}
                            onChange={handleInputChange}
                          />
                          <label className='form-check-label'>{option}</label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className='mb-3'>
                  <label className='form-label fw-medium'>Message</label>
                  <textarea
                    name='message'
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    placeholder='Type your message...'
                    className='form-control'
                    style={{ borderColor: '#dee2e6', borderRadius: '0.5rem' }}
                  ></textarea>
                </div>

                <div className='form-check mb-4'>
                  <input
                    className='form-check-input'
                    type='checkbox'
                    name='agreeToTerms'
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    required
                  />
                  <label className='form-check-label'>
                    I agree to the Terms
                  </label>
                </div>

                <div className='text-center'>
                  <button
                    type='submit'
                    className='btn btn-warning px-4 py-2 fw-semibold'
                    style={{
                      backgroundColor: '#fd7e14',
                      borderColor: '#fd7e14',
                    }}
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs Section */}
      <div className='py-5 bg-dark text-white'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-lg-8'>
              <h2 className='h1 fw-bold text-center mb-4'>FAQS</h2>
              <p className='text-center text-light opacity-75 mb-5'>
                Here are some common questions about reserving tables for our
                events.
              </p>

              <div className='accordion accordion-flush' id='faqAccordion'>
                <div className='border-bottom border-secondary pb-4 mb-4'>
                  <h3 className='h5 fw-semibold mb-3'>How do I reserve?</h3>
                  <p className='text-light opacity-75 mb-0'>
                    To reserve a table, visit our event calendar. Select the
                    event you want to attend and fill out the reservation form.
                    Make sure to submit your request ahead of time to secure
                    your spot.
                  </p>
                </div>

                <div className='border-bottom border-secondary pb-4 mb-4'>
                  <h3 className='h5 fw-semibold mb-3'>
                    Can I cancel reservations?
                  </h3>
                  <p className='text-light opacity-75 mb-0'>
                    Yes, you can cancel your reservation. Please notify us at
                    least 24 hours in advance. This allows us to accommodate
                    other guests.
                  </p>
                </div>

                <div className='border-bottom border-secondary pb-4 mb-4'>
                  <h3 className='h5 fw-semibold mb-3'>Are there any fees?</h3>
                  <p className='text-light opacity-75 mb-0'>
                    There are no fees for reserving a table at our events.
                    However, we encourage you to make a purchase during your
                    visit. This helps support our store and events.
                  </p>
                </div>

                <div className='border-bottom border-secondary pb-4 mb-4'>
                  <h3 className='h5 fw-semibold mb-3'>What if I'm late?</h3>
                  <p className='text-light opacity-75 mb-0'>
                    If you arrive late, your reservation may be held for a short
                    period. However, we cannot guarantee your table if you are
                    significantly delayed. Please call us if you expect to
                    arrive late.
                  </p>
                </div>

                <div className='pb-4 mb-4'>
                  <h3 className='h5 fw-semibold mb-3'>Can I bring friends?</h3>
                  <p className='text-light opacity-75 mb-0'>
                    Absolutely! You are welcome to bring friends to join you at
                    your reserved table. Just make sure to indicate the number
                    of guests when making your reservation.
                  </p>
                </div>
              </div>

              <div className='text-center mt-5'>
                <h3 className='h4 fw-bold mb-3'>STILL HAVE QUESTIONS?</h3>
                <p className='text-light opacity-75 mb-4'>
                  We're here to help!
                </p>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className='btn btn-warning px-4 py-2'
                  style={{ backgroundColor: '#fd7e14', borderColor: '#fd7e14' }}
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Availability Display */}
      <div className='py-5 bg-white'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-lg-8'>
              <h2 className='h4 fw-bold text-center mb-4'>Jan 19, 2025</h2>

              <div className='row mb-4'>
                <div className='col-3 text-center fw-semibold'>Table A</div>
                <div className='col-3 text-center fw-semibold'>Table B</div>
                <div className='col-3 text-center fw-semibold'>Table C</div>
                <div className='col-3 text-center fw-semibold'>Table D</div>
              </div>

              {/* Time Slots */}
              <div className='d-flex flex-column gap-3'>
                {['12pm - 3pm', '12pm - 3pm', '12pm - 3pm'].map(
                  (timeSlot, slotIndex) => (
                    <div key={slotIndex} className='row align-items-center g-2'>
                      <div className='col-2 fw-semibold text-muted'>
                        {timeSlot}
                      </div>
                      <div className='col-2'>
                        <div
                          className='text-center p-3 rounded'
                          style={{ backgroundColor: '#28a745' }}
                        >
                          <div className='fw-semibold text-white mb-2'>
                            AVAILABLE
                          </div>
                          <button className='btn btn-sm btn-light text-success'>
                            Reserve Table
                          </button>
                        </div>
                      </div>
                      <div className='col-2'>
                        <div
                          className={`text-center p-3 rounded ${
                            slotIndex === 0 || slotIndex === 1
                              ? 'bg-danger'
                              : ''
                          }`}
                          style={{
                            backgroundColor:
                              slotIndex === 0 || slotIndex === 1
                                ? '#dc3545'
                                : '#28a745',
                          }}
                        >
                          <div className='fw-semibold text-white mb-2'>
                            {slotIndex === 0 || slotIndex === 1
                              ? 'BOOKED'
                              : 'AVAILABLE'}
                          </div>
                          {!(slotIndex === 0 || slotIndex === 1) && (
                            <button className='btn btn-sm btn-light text-success'>
                              Reserve Table
                            </button>
                          )}
                        </div>
                      </div>
                      <div className='col-2'>
                        <div
                          className='text-center p-3 rounded'
                          style={{ backgroundColor: '#28a745' }}
                        >
                          <div className='fw-semibold text-white mb-2'>
                            AVAILABLE
                          </div>
                          <button className='btn btn-sm btn-light text-success'>
                            Reserve Table
                          </button>
                        </div>
                      </div>
                      <div className='col-2'>
                        <div
                          className='text-center p-3 rounded'
                          style={{ backgroundColor: '#28a745' }}
                        >
                          <div className='fw-semibold text-white mb-2'>
                            AVAILABLE
                          </div>
                          <button className='btn btn-sm btn-light text-success'>
                            Reserve Table
                          </button>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TableReservationsPage
