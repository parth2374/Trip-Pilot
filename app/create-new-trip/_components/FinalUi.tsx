import React from 'react'

function FinalUi({ viewTrip, disable }: any) {
  return (
    <div className='flex flex-col items-center justify-center mt-6 p-6 bg-white rounded-2xl'>
      <div className='text-4xl animate-bounce mb-4'>
        🌐
      </div>
      <h2 className='mt-3 text-lg font-semibold text-blue-600'>
        ✈️ Planning your dream trip...
      </h2>
      <p className='text-gray-500 text-sm text-center mt-1'>
        Gathering best destinations, activities, and travel details for you.
      </p>
      <button 
        disabled={disable}
        onClick={viewTrip} 
        className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg w-full'
      >
        View Trip
      </button>
      <div className='w-48 h-2 bg-gray-200 rounded-full mt-4 overflow-hidden'>
        <div className='h-2 bg-blue-600 animate-pulse w-3/4'></div>
      </div>
    </div>
  )
}

export default FinalUi