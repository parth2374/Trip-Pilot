'use client'

import GlobalMap from '@/app/create-new-trip/_components/GlobalMap';
import Itinerary from '@/app/create-new-trip/_components/Itinerary';
import { Trip } from '@/app/my-trips/page';
import { useTripDetail, useUserDetail } from '@/app/provider';
import { api } from '@/convex/_generated/api';
import { useConvex } from 'convex/react';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const ViewTrips = () => {

  const { tripid } = useParams();
  const { userDetail, setUserDetail } = useUserDetail();
  const convex = useConvex();
  const [tripData, setTripData] = useState<Trip>();
  // @ts-ignore
  const { tripDetailInfo, setTripDetailInfo } = useTripDetail();

  useEffect(() => {
    userDetail && GetTrip();
  }, [userDetail])

  const GetTrip = async () => {
    const result = await convex.query(api.tripDetail.GetTripById, {
        uid: userDetail?._id,
        tripid: tripid + ''
    })
    setTripData(result);
    setTripDetailInfo(result?.tripDetail);
  }

  return (
    <div className='grid grid-cols-1 lg:grid-cols-5'>
      <div className='col-span-1 lg:col-span-3'>
        <Itinerary />
      </div>
      <div className='col-span-1 lg:col-span-2 h-125 lg:h-full'>
        <GlobalMap />
      </div>
    </div>
  )
}

export default ViewTrips