'use client'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Send } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios';
import EmptyBoxState from './EmptyBoxState'
import GroupSizeUi from './GroupSizeUi'
import BudgetUi from './BudgetUi'
import SelectDays from './SelectDays'
import FinalUi from './FinalUi'
import InterestUi from './InterestUi'
import RequirementsUi from './RequirementsUi'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { useTripDetail, useUserDetail } from '@/app/provider'
import { v4 as uuidv4 } from 'uuid'

type Message = {
    role: string,
    content: string,
    ui?: string
}

export type TripInfo = {
    budget: string,
    destination: string,
    duration: string,
    group_size: string,
    origin: string,
    hotels: Hotel[],
    itinerary: Itinerary[]
}

export type Hotel = {
    hotel_name: string;
    hotel_address: string;
    price_per_night: string;
    hotel_image_url: string;
    geo_coordinates: {
        latitude: number;
        longitude: number;
    };
    rating: number;
    description: string;
}

export type Activity = {
    place_name: string;
    place_details: string;
    place_image_url: string;
    geo_coordinates: {
        latitude: number;
        longitude: number;
    };
    place_address: string;
    ticket_pricing: string;
    time_travel_each_location: string;
    best_time_to_visit: string;
}

export type Itinerary = {
    best_time_to_visit_day: string;
    day: number;
    day_plan: string;
    best_time_to_visit: string;
    activities: Activity[];
}

const ChatBox = () => {

  const shouldAutoSend = useRef(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [isFinal, setIsFinal] = useState(false);
  const [tripDetail, setTripDetail] = useState<TripInfo>();

  const SaveTripDetail = useMutation(api.tripDetail.CreateTripDetail);
  const { userDetail, setUserDetail } = useUserDetail();
  // @ts-ignore
  const { tripDetailInfo, setTripDetailInfo } = useTripDetail();

  const onSend = async () => {
    if (!userInput?.trim()) return;
    setLoading(true);
    setUserInput('');
    const newMsg: Message = {
        role: 'user',
        content: userInput ?? ''
    }

    setMessages((prev: Message[]) => [...prev, newMsg]);

    const result = await axios.post('/api/aimodel', {
        messages: [...messages, newMsg],
        isFinal: isFinal
    });

    console.log("TRIP", result.data);

    !isFinal && setMessages((prev: Message[]) => [...prev, {
        role: 'assistant',
        content: result?.data?.resp,
        ui: result?.data?.ui
    }])

    if (isFinal) {
        setTripDetail(result?.data?.trip_plan);
        setTripDetailInfo(result?.data?.trip_plan);
        setIsFinal(false);
        const tripId = uuidv4();
        await SaveTripDetail({
            tripDetail: result?.data?.trip_plan,
            tripId: tripId,
            uid: userDetail?._id
        })
    }
    
    setLoading(false);
  }

  const RenderGenerativeUi = (ui: string) => {
    if (ui == 'budget') {
        // Budget UI Component
        return <BudgetUi onSelectedOption={(v: string) => { setUserInput(v); onSend(); shouldAutoSend.current = true; }} />
    } else if (ui == 'groupSize') {
        // Group UI Component
        return <GroupSizeUi onSelectedOption={(v: string) => { setUserInput(v); onSend(); shouldAutoSend.current = true; }} />
    } else if (ui == 'tripDuration') {
        return <SelectDays onSelectedOption={(v: string) => { setUserInput(v); onSend(); shouldAutoSend.current = true; }} />
    } else if (ui == 'interest') {
        return <InterestUi onSelectedOption={(v: string) => { setUserInput(v); onSend(); shouldAutoSend.current = true; }} />
    } else if (ui == 'requirements') {
        return <RequirementsUi onSelectedOption={(v: string) => { setUserInput(v); onSend(); shouldAutoSend.current = true; }} />
    } else if (ui == 'final') {
        return <FinalUi viewTrip={() => console.log()} disable={!tripDetail} />
    }
    return null
  }

  useEffect(() => {
    const lastMsg = messages[messages.length - 1];
    if (lastMsg?.ui == 'final') {
        setIsFinal(true);
        setUserInput('Ok, Great!');
    }
  }, [messages])

  useEffect(() => {
    if (isFinal && userInput) {
        shouldAutoSend.current = true;
    }
  }, [isFinal])

  useEffect(() => {
    if (shouldAutoSend.current) {
        shouldAutoSend.current = false;
        onSend();
    }
  }, [userInput]);

  return (
    <div className='h-[85vh] flex flex-col'>
        {messages.length == 0 &&
            <EmptyBoxState onSelectOption={(v: string) => { setUserInput(v); onSend(); }} />
        }
        {/* Display Messages */}
        <section className='flex-1 overflow-y-auto p-4'>
            {messages.map((msg: Message, index) => (
                msg.role == 'user' ?
                    <div className='flex justify-end mt-2' key={index}>
                        <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                            {msg.content}
                        </div>
                    </div>
                    :
                    <div className='flex justify-start mt-2' key={index}>
                        <div className='max-w-lg bg-gray-100 text-black px-4 py-2 rounded-lg'>
                            {msg.content}
                            {RenderGenerativeUi(msg.ui ?? '')}
                        </div>
                    </div>
            ))}
            
            {loading && (
                <div className="flex justify-start mt-3">
                    <div className="flex items-center gap-2 bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-md">
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        </div>
                        <span className="text-sm text-gray-500">Thinking...</span>
                    </div>
                </div>
            )}
            
        </section>

        {/* User Input */}
        <section>
            <div className='border rounded-2xl p-4 relative'>
                <Textarea placeholder='Start typing here...' onChange={(event) => setUserInput(event.target.value)} value={userInput} className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none' />
                <Button size={'icon'} className={'absolute bottom-6 right-6'} onClick={() => onSend()}>
                    <Send className='w-4 h-4' />
                </Button>
            </div>
        </section>
    </div>
  )
}

export default ChatBox