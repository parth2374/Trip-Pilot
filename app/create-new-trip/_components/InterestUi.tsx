'use client'

import React, { useState } from 'react'

const INTERESTS_LIST = [
  {
    id: 1,
    title: 'Adventure',
    desc: 'Hiking, sports, extreme activities',
    icon: '🪂',
    color: 'from-red-500 to-orange-600'
  },
  {
    id: 2,
    title: 'Sightseeing',
    desc: 'Landmarks, monuments, scenic views',
    icon: '🏰',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 3,
    title: 'Cultural',
    desc: 'Museums, history, local traditions',
    icon: '🎭',
    color: 'from-purple-500 to-indigo-600'
  },
  {
    id: 4,
    title: 'Food',
    desc: 'Local cuisine, dining, food tours',
    icon: '🍜',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 5,
    title: 'Nightlife',
    desc: 'Bars, clubs, entertainment',
    icon: '🎉',
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 6,
    title: 'Relaxation',
    desc: 'Spa, beaches, peaceful getaway',
    icon: '🏖️',
    color: 'from-teal-500 to-cyan-600'
  },
]

const InterestUi = ({ onSelectedOption }: any) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleInterest = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleConfirm = () => {
    if (selectedIds.length === 0) {
      alert('Please select at least one interest');
      return;
    }

    const selectedInterests = INTERESTS_LIST
      .filter(interest => selectedIds.includes(interest.id))
      .map(interest => interest.title)
      .join(', ');

    onSelectedOption(`Interests: ${selectedInterests}`);
  };

  return (
    <div className='w-full bg-gray-50 rounded-3xl p-6 sm:p-8 mt-6'>
      {/* Header */}
      <div className='mb-8'>
        <h3 className='text-2xl sm:text-3xl font-bold text-primary mb-2'>
          What interests you?
        </h3>
        <p className='text-gray-500 text-sm sm:text-base'>
          Select all that apply (you can choose multiple)
        </p>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-8'>
        {INTERESTS_LIST.map((interest) => (
          <div
            key={interest.id}
            onClick={() => toggleInterest(interest.id)}
            className={`relative overflow-hidden rounded-2xl sm:rounded-3xl cursor-pointer transition-all duration-300 ease-out ${selectedIds.includes(interest.id) ? 'ring-2 ring-white shadow-lg scale-105' : 'hover:shadow-md'}`}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${interest.color} opacity-0 transition-opacity duration-300 ${selectedIds.includes(interest.id) ? 'opacity-10' : ''}`} />

            {/* Card Content */}
            <div className={`
              relative p-5 sm:p-6 backdrop-blur-sm border border-gray-200 transition-all duration-300
              ${selectedIds.includes(interest.id)
                ? `bg-gradient-to-br ${interest.color} bg-opacity-5 border-orange-200`
                : 'bg-white/80 hover:bg-white'
              }
            `}>
              {/* Icon */}
              <div className={`
                text-4xl sm:text-5xl mb-4 transition-transform duration-300
                ${selectedIds.includes(interest.id) ? 'scale-110' : 'scale-100'}
              `}>
                {interest.icon}
              </div>

              {/* Title */}
              <h2 className={`
                text-lg sm:text-xl font-bold mb-2 transition-colors duration-300
                ${selectedIds.includes(interest.id)
                  ? 'bg-gradient-to-r text-white bg-clip-text text-transparent'
                  : 'text-gray-900'
                }
              `}>
                {interest.title}
              </h2>

              {/* Description */}
              <p className='text-xs sm:text-sm text-gray-700 mb-4'>
                {interest.desc}
              </p>

              {/* Selection Indicator */}
              {selectedIds.includes(interest.id) && (
                <div className='absolute top-3 right-3 sm:top-4 sm:right-4'>
                  <div className='flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white'>
                    <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Count */}
      <div className='mb-6'>
        <p className='text-sm text-gray-600'>
          {selectedIds.length === 0
            ? 'No interests selected'
            : `${selectedIds.length} interest${selectedIds.length !== 1 ? 's' : ''} selected`
          }
        </p>
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirm}
        disabled={selectedIds.length === 0}
        className={`
          w-full sm:w-auto px-8 py-3 sm:py-4 rounded-xl font-semibold text-white
          transition-all duration-300
          ${selectedIds.length === 0
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:scale-105'
          }
        `}
      >
        Confirm Interests ({selectedIds.length})
      </button>
    </div>
  )
}

export default InterestUi