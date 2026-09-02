"use client";

import React, { useEffect, useState } from "react";
import { Trip } from "../page";
import { ArrowBigRightIcon } from "lucide-react";
import axios from "axios";
import Link from "next/link";

type Props = {
  trip: Trip;
};

const MyTripCardItem = ({ trip }: Props) => {

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    trip && GetGooglePlaceDetail();
    console.log(trip);
  }, [trip]);

  const GetGooglePlaceDetail = async () => {
    if (!trip?.tripDetail?.itinerary?.[0]?.activities?.[0]?.place_name) {
      console.warn("Skipping API call: place_name is missing", trip);
      return;
    }

    try {
      const result = await axios.post("/api/google-place-detail", {
        placeName: trip?.tripDetail?.itinerary?.[0]?.activities?.[0]?.place_name
      });

      console.log("Place Details Result:", result?.data);

      if (result?.data?.photoUrl) {
        setPhotoUrl(result?.data?.photoUrl);
      }
    } catch (error: any) {
      console.error(
        "Error fetching place details:",
        error.response?.data || error.message,
      );
    }
  };

  return (
  <Link
    href={"/view-trip/" + trip?.tripId}
    className="group block h-full"
  >
    <div className="relative h-full overflow-hidden rounded-3xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden sm:h-64 md:h-72">
        <img
          src={photoUrl ? photoUrl : "/placeholder.jpg"}
          alt={trip?.tripId}
          width={400}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Duration */}
        <div className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
          {trip?.tripDetail?.duration}
        </div>

        {/* Destination on image */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-white/70">
            Your Journey
          </p>

          <div className="flex flex-wrap items-center gap-2 text-lg font-bold sm:text-xl md:text-2xl">
            <span>{trip?.tripDetail?.origin}</span>
            <ArrowBigRightIcon className="h-5 w-5 shrink-0 text-white/70" />
            <span>{trip?.tripDetail?.destination}</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Travel Style
            </p>

            <p className="mt-1 line-clamp-1 text-sm font-semibold sm:text-base">
              {trip?.tripDetail?.budget} Budget
            </p>
          </div>

          <div className="shrink-0 rounded-full text-center border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
            View Trip →
          </div>
        </div>
      </div>
    </div>
  </Link>
);
};

export default MyTripCardItem;
