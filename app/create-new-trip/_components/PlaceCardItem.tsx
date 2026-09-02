'use client'

import React, { useEffect, useState } from "react";
import { Activity } from "./ChatBox";
import { Clock, ExternalLink, Ticket } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import axios from "axios";

type Props = {
    activity: Activity
}

const PlaceCardItem = ({ activity }: Props) => {

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (activity?.place_name) {
      GetGooglePlaceDetail();
    }
  }, [activity]);

  const GetGooglePlaceDetail = async () => {
    if (!activity?.place_name) {
      console.warn("Skipping API call: place_name is missing", activity);
      return;
    }

    try {
      const result = await axios.post('/api/google-place-detail', {
        placeName: activity.place_name
      });

      console.log("Place Details Result:", result?.data);

      if (result?.data?.photoUrl) {
        setPhotoUrl(result?.data?.photoUrl);
      }
    } catch (error: any) {
      console.error("Error fetching place details:", error.response?.data || error.message);
    }
  };
  
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
      <div className="space-y-3">
        {/* Image Container with Fixed Aspect Ratio & Scale Hover */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          <img
            src={photoUrl || "/placeholder.jpg"}
            alt={activity?.place_name || "Activity image"}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Title & Details */}
        <div className="space-y-1.5 px-4">
          <h2 className="line-clamp-1 text-lg font-bold text-neutral-900 dark:text-white">
            {activity?.place_name}
          </h2>
          <p className="line-clamp-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            {activity?.place_details}
          </p>
        </div>

        {/* Metadata Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-medium px-4">
          {activity?.ticket_pricing && (
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
              <Ticket className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1">{activity?.ticket_pricing}</span>
            </div>
          )}

          {activity?.best_time_to_visit && (
            <div className="inline-flex items-center gap-1.5 rounded-md bg-orange-50 px-2.5 py-1 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1">{activity?.best_time_to_visit}</span>
            </div>
          )}
        </div>
      </div>

      {/* Map Button */}
      <div className="mt-1 pt-2 p-4">
        <Link
          href={
            `https://www.google.com/maps/search/?api=1&query=` +
            activity?.place_name
          }
          target="_blank"
          className="block w-full"
        >
          <Button
            variant={"outline"}
            size={"sm"}
            className="mt-2 flex w-full items-center justify-center gap-2 font-medium transition-colors hover:bg-neutral-900 hover:text-white dark:hover:bg-neutral-100 dark:hover:text-neutral-900"
          >
            <span>View</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PlaceCardItem;