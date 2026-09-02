'use client';

import { Button } from '@/components/ui/button'
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog'
import { Textarea } from '@/components/ui/textarea'
import { useUser } from '@clerk/nextjs'
import { ArrowDown, Gem, Globe2, Mountain, Plane, Send } from 'lucide-react'
import { useRouter } from 'next/navigation';
import React from 'react'

export const suggestions = [
    {
        title: 'Create New Trip',
        icon: <Globe2 className='text-orange-400 h-5 w-5' />
    },
    {
        title: 'Inspire me where to go',
        icon: <Plane className='text-green-400 h-5 w-5' />
    },
    {
        title: 'Discover Hidden Gems',
        icon: <Gem className='text-red-400 h-5 w-5' />
    },
    {
        title: 'Adventure Destination',
        icon: <Mountain className='text-yellow-400 h-5 w-5' />
    }
]

const Hero = () => {

  const { user } = useUser();
  const router = useRouter();
  
  const onSend = () => {
    if (!user) {
        router.push('/sign-in');
        return;
    }
    // Navigate to create trip planner web page
    router.push('/create-new-trip');
  }

  return (
    <div className='mt-10 lg:mt-24 flex justify-center w-full'>
        <div className='max-w-3xl w-full text-center space-y-6 px-4 lg:px-0'>
            <h1 className='text-4xl md:text-5xl font-bold'>Hey, I'm your personal <span className='text-primary'>Trip Planner</span></h1>
            <p className='text-lg'>Tell me what you want, and I'll handle the rest - Flights, Hotels, Trip Planner all in seconds</p>

            {/* Input Box */}
            <div>
                <div className='border rounded-2xl p-4 relative'>
                    <Textarea placeholder='Create a trip from Paris to New York' className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none' />
                    <Button size={'icon'} className={'absolute bottom-6 right-6'} onClick={() => onSend()}>
                        <Send className='w-4 h-4' />
                    </Button>
                </div>
            </div>

            {/* Suggestion List */}
            <div className='flex gap-5 flex-wrap p-5 md:p-0 lg:p-0 justify-center items-center'>
                {suggestions.map((suggestion, index) => (
                    <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white'>
                        {suggestion.icon}
                        <h2 className='text-sm'>{suggestion.title}</h2>
                    </div>
                ))}
            </div>

            <div className='flex items-center justify-center flex-col'>
                <h2 className='my-7 mt-14 flex gap-2 text-center'>Not sure where to start? <strong>See how it works</strong> <ArrowDown /></h2>

                {/* Video Section */}
                <HeroVideoDialog
                    className="block dark:hidden"
                    animationStyle="from-center"
                    videoSrc="/output.mp4"
                    thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
                    thumbnailAlt="Dummy Video Thumbnail"
                />
            </div>
        </div>
    </div>
  )
}

export default Hero