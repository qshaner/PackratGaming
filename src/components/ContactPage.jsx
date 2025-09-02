import { MapPin, Mail, Phone } from 'lucide-react'

// Contact Page with Bootstrap
const ContactPage = () => (
  <div style={{ minHeight: '100vh' }} className='bg-light'>
    {/* Bootstrap CSS */}
    <link
      href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css'
      rel='stylesheet'
    />

    {/* Contact Info */}
    <div className='py-5'>
      <div className='container py-4'>
        <div className='row g-5 text-center'>
          <div className='col-md-4'>
            <div className='d-flex flex-column align-items-center'>
              <div
                className='d-flex justify-content-center align-items-center bg-secondary rounded-circle mb-4'
                style={{ width: '4rem', height: '4rem' }}
              >
                <Mail className='text-muted' size={32} />
              </div>
              <h3
                className='h4 fw-bold mb-4'
                style={{ letterSpacing: '0.05em' }}
              >
                EMAIL
              </h3>
              <p className='text-muted mb-4 lh-lg'>
                For inquiries, please reach out to us via email.
              </p>
              <p className='fw-semibold text-dark'>info@gamingstore.com</p>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='d-flex flex-column align-items-center'>
              <div
                className='d-flex justify-content-center align-items-center bg-secondary rounded-circle mb-4'
                style={{ width: '4rem', height: '4rem' }}
              >
                <Phone className='text-muted' size={32} />
              </div>
              <h3
                className='h4 fw-bold mb-4'
                style={{ letterSpacing: '0.05em' }}
              >
                PHONE
              </h3>
              <p className='text-muted mb-4 lh-lg'>
                Call us for more information or assistance.
              </p>
              <p className='fw-semibold text-dark'>+1 (555) 123-4567</p>
            </div>
          </div>

          <div className='col-md-4'>
            <div className='d-flex flex-column align-items-center'>
              <div
                className='d-flex justify-content-center align-items-center bg-secondary rounded-circle mb-4'
                style={{ width: '4rem', height: '4rem' }}
              >
                <MapPin className='text-muted' size={32} />
              </div>
              <h3
                className='h4 fw-bold mb-4'
                style={{ letterSpacing: '0.05em' }}
              >
                OFFICE
              </h3>
              <p className='text-muted mb-4 lh-lg'>
                Visit us at our physical location for events and more.
              </p>
              <p className='fw-semibold text-dark'>
                456 Gaming Ave, Sydney NSW 2000 AU
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* FAQs */}
    <div className='py-5 bg-dark text-white'>
      <div className='container py-4' style={{ maxWidth: '48rem' }}>
        <h2 className='display-4 fw-bold text-center mb-4'>FAQS</h2>
        <p className='text-center text-light-emphasis mb-5 lead'>
          Find answers to common questions about contacting us and our store
          operations.
        </p>

        <div className='d-flex flex-column gap-5'>
          <div>
            <h3 className='h5 fw-semibold mb-3'>How can I contact?</h3>
            <p className='text-light-emphasis lh-lg mb-0'>
              You can reach us via phone at (555) 123-4567 or send us an email
              at info@gamingstore.com. Our team is available during store hours
              to assist you. We also encourage you to visit us in person for
              immediate assistance.
            </p>
          </div>

          <div>
            <h3 className='h5 fw-semibold mb-3'>What are store hours?</h3>
            <p className='text-light-emphasis lh-lg mb-0'>
              We are open Monday through Saturday from 10 AM to 8 PM and Sunday
              from 12 PM to 6 PM. Please check our website for any holiday
              hours. We look forward to seeing you!
            </p>
          </div>

          <div>
            <h3 className='h5 fw-semibold mb-3'>Can I reserve a table?</h3>
            <p className='text-light-emphasis lh-lg mb-0'>
              Yes, you can reserve a table for our events through the event
              calendar on our website. Simply select the event and follow the
              prompts to secure your spot. Reservations are subject to
              availability.
            </p>
          </div>

          <div>
            <h3 className='h5 fw-semibold mb-3'>Do you host events?</h3>
            <p className='text-light-emphasis lh-lg mb-0'>
              Absolutely! We host a variety of gaming events, including
              tournaments and game nights. Check our event calendar for upcoming
              events and details on how to participate. We love bringing the
              community together!
            </p>
          </div>

          <div>
            <h3 className='h5 fw-semibold mb-3'>How to suggest events?</h3>
            <p className='text-light-emphasis lh-lg mb-0'>
              You can suggest events by filling out the form available on our
              website. We welcome all ideas and strive to accommodate community
              interests. Your input helps us create a vibrant gaming atmosphere!
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default ContactPage
