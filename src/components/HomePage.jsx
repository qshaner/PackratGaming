import { Calendar, Clock } from 'lucide-react'

// Bootstrap CSS CDN is automatically included
const HomePage = () => (
  <div style={{ minHeight: '100vh' }} className='bg-light'>
    {/* Bootstrap CSS */}
    <link
      href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css'
      rel='stylesheet'
    />

    {/* Explore Our Events Section */}
    <div className='bg-white py-4'>
      <div className='container'>
        <h2 className='h2 fw-bold mb-4'>Explore Our Events</h2>
        <div className='d-flex flex-column gap-3'>
          <div
            className='d-flex align-items-center p-3 border rounded bg-white'
            style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#f8f9fa')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = 'white')}
          >
            <div
              className='d-flex align-items-center justify-content-center rounded-circle me-3'
              style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#fff3cd',
              }}
            >
              <Calendar size={16} style={{ color: '#fd7e14' }} />
            </div>
            <div>
              <h3 className='h6 fw-semibold mb-1'>Reserve Seats</h3>
              <p className='text-muted mb-0'>
                Secure your spot at our next event!
              </p>
            </div>
          </div>
          <div
            className='d-flex align-items-center p-3 border rounded bg-white'
            style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#f8f9fa')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = 'white')}
          >
            <div
              className='d-flex align-items-center justify-content-center rounded-circle me-3'
              style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#fff3cd',
              }}
            >
              <Clock size={16} style={{ color: '#fd7e14' }} />
            </div>
            <div>
              <h3 className='h6 fw-semibold mb-1'>Upcoming Events</h3>
              <p className='text-muted mb-0'>
                Check out what's happening this week!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Hero Section */}
    <div className='bg-dark text-white py-5 position-relative'>
      <div className='container text-center py-5'>
        <div className='mb-4'>
          <div className='display-1 fw-bold text-danger mb-3'>GAMES</div>
        </div>
        <h1 className='display-3 fw-bold mb-4'>
          DISCOVER EXCITING EVENTS
          <br />
          AND PRODUCTS HERE!
        </h1>
        <p className='lead mb-4 mx-auto' style={{ maxWidth: '600px' }}>
          Join us for thrilling gaming events and explore our unique in-store
          products. Stay connected and never miss out on the fun!
        </p>
        <div className='d-flex justify-content-center gap-3 flex-wrap'>
          <button className='btn btn-warning btn-lg fw-semibold px-4'>
            Learn More
          </button>
          <button className='btn btn-secondary btn-lg fw-semibold px-4'>
            Sign Up
          </button>
        </div>
      </div>
    </div>

    {/* Event Highlights */}
    <div className='py-5 bg-white'>
      <div className='container'>
        <h2 className='display-4 fw-bold mb-4'>Event Highlights</h2>
        <p className='text-muted mb-5'>
          Explore our vibrant community and exciting events!
        </p>
        <div className='row g-4'>
          <div className='col-md-4'>
            <div className='card border-0 bg-light overflow-hidden'>
              <div
                className='card-img-top'
                style={{
                  height: '200px',
                  background:
                    'linear-gradient(135deg, #fd7e14 0%, #dc3545 100%)',
                }}
              ></div>
              <div className='card-body p-4'>
                <h3 className='card-title h6 fw-semibold mb-2'>
                  Gaming Tournament
                </h3>
                <p className='card-text text-muted mb-0'>
                  Join our weekly gaming competitions
                </p>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='card border-0 bg-light overflow-hidden'>
              <div
                className='card-img-top'
                style={{
                  height: '200px',
                  background:
                    'linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)',
                }}
              ></div>
              <div className='card-body p-4'>
                <h3 className='card-title h6 fw-semibold mb-2'>
                  Community Night
                </h3>
                <p className='card-text text-muted mb-0'>
                  Meet fellow gamers and make friends
                </p>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='card border-0 bg-light overflow-hidden'>
              <div
                className='card-img-top'
                style={{
                  height: '200px',
                  background:
                    'linear-gradient(135deg, #198754 0%, #0d6efd 100%)',
                }}
              ></div>
              <div className='card-body p-4'>
                <h3 className='card-title h6 fw-semibold mb-2'>New Releases</h3>
                <p className='card-text text-muted mb-0'>
                  Try the latest games before anyone else
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Featured Products */}
    <div className='py-5 bg-dark text-white'>
      <div className='container'>
        <div className='row g-5 align-items-center'>
          <div className='col-md-6'>
            <p className='text-warning small text-uppercase mb-2'>Discover</p>
            <h1 className='display-4 fw-bold mb-4'>
              EXPLORE OUR FEATURED IN-STORE PRODUCTS
            </h1>
            <p
              className='text-light mb-4'
              style={{ color: '#adb5bd !important' }}
            >
              Dive into our handpicked selection of gaming essentials. Each
              product is designed to enhance your gaming experience.
            </p>
            <div className='row g-4 mb-4'>
              <div className='col-6'>
                <h3 className='h5 fw-bold mb-2'>TOP PICKS</h3>
                <p className='text-muted small'>
                  Check out the latest games and accessories available in-store!
                </p>
              </div>
              <div className='col-6'>
                <h3 className='h5 fw-bold mb-2'>NEW ARRIVALS</h3>
                <p className='text-muted small'>
                  Be the first to grab our newest gaming products!
                </p>
              </div>
            </div>
            <div className='d-flex gap-3 flex-wrap'>
              <button className='btn btn-warning btn-lg'>Shop</button>
              <button className='btn btn-outline-secondary btn-lg'>
                Learn More
              </button>
            </div>
          </div>
          <div className='col-md-6'>
            <div
              className='card bg-warning text-dark border-0 rounded-3 p-5 text-center'
              style={{
                background:
                  'linear-gradient(135deg, #fd7e14 0%, #dc3545 100%) !important',
              }}
            >
              <div className='display-1 fw-bold mb-3 text-white'>MTG</div>
              <div className='h4 fw-bold mb-2 text-white'>
                MAGIC THE GATHERING
              </div>
              <div className='display-4 fw-bold text-white'>ARENA</div>
              <div className='mt-4'>
                <div
                  className='mx-auto d-flex align-items-center justify-content-center rounded-circle'
                  style={{
                    width: '128px',
                    height: '128px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                  }}
                >
                  <div
                    className='rounded-circle'
                    style={{
                      width: '96px',
                      height: '96px',
                      backgroundColor: 'rgba(220,53,69,0.8)',
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default HomePage
