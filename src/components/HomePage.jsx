import { Carousel, Image } from 'react-bootstrap'

const HomePage = () => (
  <div style={{ minHeight: '100vh' }} className='bg-light'>
    {/* Bootstrap CSS */}
    <link
      href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css'
      rel='stylesheet'
    />
    <link rel='stylesheet' href='src\components\HomePage.css' />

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
      </div>
      <div className='mx-auto mt-2'>
        <Carousel>
          <Carousel.Item>
            <Image
              className='d-block w-100 CarouselItem'
              src='src\assets\PackratGamingInside.jpg'
            />
            <Carousel.Caption>
              <div className='af-bg-dark-transparent py-3'>
                <h3>Packrat Gaming</h3>
                <p>We would love to see you!</p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <Image
              className='d-block w-100 CarouselItem'
              src='src\assets\MTG_Spiderman_EN.png'
            />
            <Carousel.Caption>
              <div className='af-bg-dark-transparent py-3'>
                <h3>Magic the Gathering</h3>
                <p>We stock the Spiderman Expansion</p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <Image
              className='d-block w-100 CarouselItem'
              src='src\assets\pokemon_BW_Bundles.png'
            />
            <Carousel.Caption>
              <div className='af-bg-dark-transparent py-3'>
                <h3>Pokemon</h3>
                <p>Individual cards and packs</p>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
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
  </div>
)

export default HomePage
