'use client'

import React, { useState } from 'react'
import { Mail, Send } from 'lucide-react'

interface FormData {
  name: string
  email: string
  message: string
}

const ContactUs = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    try {
      // TODO: Replace with your actual API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSuccess(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='w-full bg-white'>
      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-6 sm:p-10 lg:p-16'>
          {/* Left Section - Image with Testimonial */}
          <div className='flex flex-col justify-between'>
            {/* Background Image */}
            <div
              className='relative h-64 sm:h-80 lg:h-96 rounded-lg lg:rounded-2xl overflow-hidden shadow-lg mb-6'
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              {/* Overlay gradient */}
              <div className='absolute inset-0 bg-gradient-to-t from-black/40 to-transparent'></div>

              {/* Testimonial Card */}
              <div className='absolute bottom-6 left-6 right-6 sm:left-8 sm:right-8 bg-white rounded-lg p-4 sm:p-6 shadow-xl max-w-md'>
                <p className='text-gray-900 font-semibold text-sm sm:text-base leading-relaxed mb-4'>
                  "Our AI Travel Planner helped me create the perfect itinerary without spending hours planning. The personalized recommendations were spot-on!"
                </p>

                {/* User Info */}
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold'>
                    JP
                  </div>
                  <div>
                    <p className='font-semibold text-gray-900 text-sm sm:text-base'>Sarah Johnson</p>
                    <p className='text-gray-600 text-xs sm:text-sm'>Travel Enthusiast</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Contact Form */}
          <div className='flex flex-col justify-start lg:justify-center'>
            {/* Header */}
            <div className='mb-8'>
              {/* Logo */}
              <div className='flex items-center gap-2 mb-4'>
                <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg sm:text-xl'>
                  ✈️
                </div>
              </div>

              <h2 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-3'>Contact us</h2>
              <p className='text-gray-600 text-sm sm:text-base'>
                We're here to help with any questions. Email us at{' '}
                <a href='mailto:contact@aitravelplanner.com' className='text-blue-600 font-semibold hover:underline'>
                  contact@aitravelplanner.com
                </a>
                .
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className='space-y-4 sm:space-y-5'>
              {/* Name Field */}
              <div>
                <label htmlFor='name' className='block text-gray-700 font-semibold text-sm mb-2'>
                  Name
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder='Your name'
                  className='w-full px-4 py-3 sm:py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base'
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor='email' className='block text-gray-700 font-semibold text-sm mb-2'>
                  Email
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='you@email.com'
                  className='w-full px-4 py-3 sm:py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base'
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor='message' className='block text-gray-700 font-semibold text-sm mb-2'>
                  Message
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  placeholder='How can we help you?'
                  rows={5}
                  className='w-full px-4 py-3 sm:py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm sm:text-base'
                  required
                ></textarea>
              </div>

              {/* Success Message */}
              {success && (
                <div className='p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg'>
                  <p className='text-green-700 text-sm sm:text-base font-semibold'>✓ Message sent successfully!</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type='submit'
                disabled={loading}
                className='w-full py-3 sm:py-4 px-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-bold rounded-lg hover:from-gray-800 hover:to-gray-700 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base'
              >
                {loading ? (
                  <>
                    <span className='animate-spin'>⏳</span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className='w-4 h-4 sm:w-5 sm:h-5' />
                    Send
                  </>
                )}
              </button>
            </form>

            {/* Additional Info */}
            <p className='text-xs sm:text-sm text-gray-500 mt-4'>
              We'll get back to you within 24 hours.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-gray-200'>
        <div className='max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-6 sm:py-8'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8'>
            {/* Column 1 */}
            <div>
              <h4 className='font-bold text-gray-900 mb-3 text-sm sm:text-base'>Product</h4>
              <ul className='space-y-2'>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Features
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Pricing
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Security
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className='font-bold text-gray-900 mb-3 text-sm sm:text-base'>Company</h4>
              <ul className='space-y-2'>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    About
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Blog
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className='font-bold text-gray-900 mb-3 text-sm sm:text-base'>Resources</h4>
              <ul className='space-y-2'>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Documentation
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    API Reference
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4 */}
            <div>
              <h4 className='font-bold text-gray-900 mb-3 text-sm sm:text-base'>Legal</h4>
              <ul className='space-y-2'>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className='border-t border-gray-200 pt-6 sm:pt-8'>
            <div className='flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6'>
              <p className='text-gray-600 text-xs sm:text-sm text-center sm:text-left'>
                © 2024 AI Travel Planner. All rights reserved.
              </p>
              <div className='flex items-center gap-4 sm:gap-6'>
                <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                  Twitter
                </a>
                <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                  LinkedIn
                </a>
                <a href='#' className='text-gray-600 hover:text-gray-900 text-xs sm:text-sm transition'>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactUs