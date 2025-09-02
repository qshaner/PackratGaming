// Game Nights Page (Placeholder)
const GameNightsPage = () => {
  return (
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
}

export default GameNightsPage
