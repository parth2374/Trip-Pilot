'use client'

import React, { useState } from 'react'

const REQUIREMENTS_LIST = [
  {
    id: 1,
    title: 'Wheelchair Access',
    desc: 'Accessible facilities needed',
    icon: '♿',
  },
  {
    id: 2,
    title: 'Vegetarian/Vegan',
    desc: 'Special dietary preferences',
    icon: '🥗',
  },
  {
    id: 3,
    title: 'Pet Friendly',
    desc: 'Traveling with pets',
    icon: '🐕',
  },
  {
    id: 4,
    title: 'Budget Hotels',
    desc: 'Prefer economy accommodations',
    icon: '🏨',
  },
  {
    id: 5,
    title: 'Luxury Stays',
    desc: 'Premium accommodations only',
    icon: '⭐',
  },
  {
    id: 6,
    title: 'Direct Flights',
    desc: 'Non-stop flights preferred',
    icon: '✈️',
  },
  {
    id: 7,
    title: 'WiFi Essential',
    desc: 'Need reliable internet',
    icon: '📶',
  },
  {
    id: 8,
    title: 'No Requirements',
    desc: 'Flexible with everything',
    icon: '✨',
  },
]

const RequirementsUi = ({ onSelectedOption }: any) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleRequirement = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleConfirm = () => {
    let selectedRequirements = '';

    if (selectedIds.length === 0 || selectedIds.includes(8)) {
      selectedRequirements = 'No special requirements';
    } else {
      selectedRequirements = REQUIREMENTS_LIST
        .filter(req => selectedIds.includes(req.id))
        .map(req => req.title)
        .join(', ');
    }

    onSelectedOption(`Requirements: ${selectedRequirements}`);
  };

  return (
    <div className='w-full mt-6'>
      {/* Header */}
      <div className='mb-8'>
        <h3 className='text-2xl sm:text-3xl font-bold text-blue-500 mb-2'>
          Any special requirements?
        </h3>
        <p className='text-gray-500 text-sm sm:text-base'>
          Select what applies to you (optional - choose none if flexible)
        </p>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-8'>
        {REQUIREMENTS_LIST.map((requirement) => (
          <div
            key={requirement.id}
            onClick={() => toggleRequirement(requirement.id)}
            className={`p-4 sm:p-5 rounded-2xl cursor-pointer transition-all duration-300 ease-out flex flex-col items-center text-center border-2
              ${selectedIds.includes(requirement.id)
                ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-400 shadow-md'
                : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
              }
            `}
          >
            {/* Icon */}
            <div className={`text-3xl sm:text-4xl mb-2 transition-transform duration-300 ${selectedIds.includes(requirement.id) ? 'scale-110' : 'scale-100'}`}>
              {requirement.icon}
            </div>

            {/* Title */}
            <h3 className={`
              text-xs sm:text-sm font-bold mb-1 transition-colors duration-300
              ${selectedIds.includes(requirement.id)
                ? 'text-blue-700'
                : 'text-gray-900'
              }
            `}>
              {requirement.title}
            </h3>

            {/* Description */}
            <p className='text-xs text-gray-600'>
              {requirement.desc}
            </p>

            {/* Checkbox */}
            <div className={`mt-3 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300
              ${selectedIds.includes(requirement.id)
                ? 'bg-blue-500 border-blue-500'
                : 'border-gray-300'
              }
            `}>
              {selectedIds.includes(requirement.id) && (
                <svg className='w-3 h-3 text-white' fill='currentColor' viewBox='0 0 20 20'>
                  <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Count */}
      <div className='mb-6'>
        <p className='text-sm text-gray-600'>
          {selectedIds.length === 0 || selectedIds.includes(8)
            ? 'No special requirements selected'
            : `${selectedIds.length} requirement${selectedIds.length !== 1 ? 's' : ''} selected`
          }
        </p>
      </div>

      {/* Buttons */}
      <div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
        <button
          onClick={handleConfirm}
          className='flex-1 px-8 py-3 sm:py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:scale-105 transition-all duration-300'
        >
          Confirm
        </button>
        <button
          onClick={() => {
            setSelectedIds([]);
            onSelectedOption('Requirements: None');
          }}
          className='flex-1 px-8 py-3 sm:py-4 rounded-xl font-semibold bg-white border-2 border-gray-300 text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all duration-300'
        >
          Skip (No Requirements)
        </button>
      </div>

      {/* Help Text */}
      <p className='text-xs text-gray-500 mt-4 text-center'>
        You can always modify these later in your itinerary
      </p>
    </div>
  )
}

export default RequirementsUi