// Event Detail Page - Standard Bootstrap Classes
const EventDetailPage = (selectedEvent, setCurrentPage, setReservationData) => {
  return (
    <div className='min-vh-100 bg-light'>
      {/* Hero Section */}
      <div className='bg-dark text-white py-5'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-lg-8 text-center'>
              <h1 className='display-4 fw-bold mb-4'>EPIC GAME NIGHT</h1>
              <p className='lead text-light mb-4'>
                Join us for an unforgettable evening filled with games,
                camaraderie, and fun challenges!
              </p>
              <div className='h2 fw-bold mb-2'>
                {selectedEvent?.date || 'Sat 18 Feb'}
              </div>
              <div className='h5 mb-4'>19 Spots left</div>

              {/* Countdown Timer */}
              <div className='row justify-content-center mt-5 mb-5'>
                <div className='col-3 col-md-2'>
                  <div className='display-5 fw-bold'>45</div>
                  <div className='text-muted'>Days</div>
                </div>
                <div className='col-3 col-md-2'>
                  <div className='display-5 fw-bold'>12</div>
                  <div className='text-muted'>Hours</div>
                </div>
                <div className='col-3 col-md-2'>
                  <div className='display-5 fw-bold'>44</div>
                  <div className='text-muted'>Mins</div>
                </div>
                <div className='col-3 col-md-2'>
                  <div className='display-5 fw-bold'>29</div>
                  <div className='text-muted'>Secs</div>
                </div>
              </div>

              <div className='row justify-content-center'>
                <div className='col-md-8 col-lg-6'>
                  <div className='input-group mb-3'>
                    <input
                      type='email'
                      placeholder='Enter your email'
                      className='form-control'
                    />
                    <button
                      onClick={() => {
                        setReservationData({
                          event: 'Epic Game Night',
                          date: selectedEvent?.date || 'Sat 18 Feb',
                        })
                        setCurrentPage('reservations')
                      }}
                      className='btn btn-warning text-white fw-semibold'
                    >
                      See my spot
                    </button>
                  </div>
                  <p className='small text-muted'>
                    We promise we won't add you to any mailing list - just let
                    us know you're interested!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className='py-5 bg-white'>
        <div className='container'>
          <div className='row justify-content-center'>
            <div className='col-lg-10'>
              <h2 className='display-6 fw-bold mb-4'>INTRODUCTION</h2>
              <p className='text-muted mb-4'>
                Ut enim ad minim veniam lorem ipsum dolor sit amet. Vel illum
                suspendisse mauris elementum laoreet sed vestibulum nibs.
                Rhoncus massa mauris, sit et. Tellus placerat lorem urna velit
                mauris consectetur bibendum nisl molestie eget et consequat.
              </p>
              <p className='text-muted mb-5'>
                Eget quis mi lorem placerat tempor fugit et potenti mauris sit
                molestie, molestie mauris eget magna auctor sapien mauris
                placerat tellus lorem praesent vitam. Quam at tellus erat ut
                justo sed et et phasellus ipsum sodales mi lobortis tellus
                luctus dolor quam mattis posuere in tortor proin rutbor elit
                eget.
              </p>

              {/* Magic Arena Image Placeholder */}
              <div className='bg-warning bg-gradient rounded p-5 mb-5 text-center text-white'>
                <div className='h3 fw-bold mb-2'>MAGIC THE GATHERING</div>
                <div className='display-4 fw-bold'>ARENA</div>
                <div className='mt-3 small'>Image credits goes here</div>
              </div>

              <div className='small text-muted'>
                <p className='fw-bold mb-3'>
                  QUIICULUS ENIM AT AUCTOR URNA SED ANTE MILLA ALIQUET TELLUS
                  LIBERO MAURIS. LOREM VENENATIS LOREM DOLOR SIT NIBH A AMET
                  PELLENTESQUE VULPUTATE LIGULA VEL TELLUS NE MAURIS DOLOR AT
                  TELLUS LOREM PRAESENT MAURIS ALIQUAM SAGITTIS VITAE RUTRUM
                  DUIS IPSUM EGET NEC AMET EGESTAS PHASELLUS URNA MAURIS VARIUM
                  EU SODALES DOLOR IN LOREM.
                </p>

                <p className='mb-3'>
                  Ulla vita ut pharetra vel mauris. Phasellus et arcu
                  ullamcorper bibendum ute fermentum eros dignissim fugebus amet
                  rutrum conseqauat nisl. Aliquam tempus elit vel mauris vhuis
                  ut. Vestibulum bibendum tellus rutrum posuere dui amet dapibus
                  fringilla. Cursus futura condimentum lorem adipiscing vel elit
                  et. Rutrum nisl, sollicitudin rutrum lobortis bibendum tellus
                  tempor lacus. elit aliquam consequat vel mauris at vitae dolor
                  laoreet. Ut et scelerisque ligula placerat. Dolor lorem, eget
                  ruttur lectus ut honcol pharetra, pellentey,
                </p>

                <p className='mb-3'>
                  Ipsum qui molestie molour quam rutrum. Odareris nisl placerat
                  in tellus mauris. Non pellentesque congue sapir consectetur
                  cursus turpis. Sagittis aliter lorem tempor ut dolor. Duis ut
                  sit tellus mauris elit ipsum lobortis finibus rutrum lorem
                  consectetur tellus. Tempor.
                </p>

                <p className='mb-4'>
                  Tristique vitae pellentesque elementis vitibus elit vel mauris
                  rutrum. Blandit vitae, pharetera adipiscing mauris fugiat
                  placerat amet mauris vitae pellentesque rutrum. Oeqctur ut
                  tempor lorem tempor, dolorem quer nisl quam rutrum tempor
                  bibendum mauris. Auctor placerat mauris consectetur vel. Lorem
                  quam ipsam mauris rutrum lorem adipiscing.
                </p>
              </div>

              <h3 className='h2 fw-bold mt-5 mb-4'>CONCLUSION</h3>
              <p className='text-muted'>
                Mauris amet consequat ut cursus, adipiscing elit vel lorem.
                Tellus ut scelerisque vel ultricies rutrum. Duis sit et vel non
                leo mauris elt, eget neque. Egestas lorem et consequatat mauris.
                Phat et ut condumentum arlci ut duis ipsum bibendum. Quam
                posuere lorem mauris tellus tempor elit, consectetur ligulae ut.
                Nulla rutrum. Ut et vel tempus. Phat et scelerisque mauris
                sollicitudin sed malesuada consequat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetailPage
