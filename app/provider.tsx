'use client'

import React, { useContext, useEffect, useState } from 'react'
import Header from './_components/Header';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '@/context/UserDetailContext';
import { TripContextType, TripDetailContext } from '@/context/TripDetailContext';
import { TripInfo } from './create-new-trip/_components/ChatBox';

const Provider = ({
    children
}: Readonly<{
    children: React.ReactNode;
}>) => {

  const { user } = useUser();
  const CreateUser = useMutation(api.user.CreateNewUser)
  const [userDetail, setUserDetail] = useState<any>();
  const [tripDetailInfo, setTripDetailInfo] = useState<TripInfo | null>(null);

  useEffect(() => {
    if (!user) return;

    const saveUser = async () => {
      try {
        const result = await CreateUser({
          email: user.primaryEmailAddress?.emailAddress ?? "",
          imageUrl: user.imageUrl,
          name: user.fullName ?? "",
        });
        setUserDetail(result);
      } catch (error) {
        console.error("Error saving user:", error);
      }
    };

    saveUser();
  }, [user, CreateUser]);

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <TripDetailContext.Provider value={{ tripDetailInfo, setTripDetailInfo }}>
        <div>
          <Header />
          {children}
        </div>
      </TripDetailContext.Provider>
    </UserDetailContext.Provider>
  )
}

export default Provider

export const useUserDetail = () => {
  return useContext(UserDetailContext);
}

export const useTripDetail = (): TripContextType | undefined => {
  return useContext(TripDetailContext);
}