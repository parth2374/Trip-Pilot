"use client";

import { Star, Wallet } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Hotel } from "./ChatBox";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import axios from "axios";

type Props = {
  hotel: Hotel;
};

const HotelCardItem = ({ hotel }: Props) => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (hotel?.hotel_name) {
      GetGooglePlaceDetail();
    }
  }, [hotel]);

  const GetGooglePlaceDetail = async () => {
    if (!hotel?.hotel_name) {
      console.warn("Skipping API call: hotel_name is missing", hotel);
      return;
    }

    try {
      const result = await axios.post("/api/google-place-detail", {
        placeName: hotel.hotel_name,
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
    <div className="group overflow-hidden mb-6 z-50 rounded-2xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Hotel Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={photoUrl || "/placeholder.jpg"}
          alt={hotel?.hotel_name || "Hotel"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Rating Badge */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold shadow-md backdrop-blur">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span>{hotel?.rating}</span>
        </div>

        {/* Image Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        {/* Hotel Name */}
        <h2 className="line-clamp-1 text-lg font-bold tracking-tight sm:text-xl">
          {hotel?.hotel_name}
        </h2>

        {/* Address */}
        <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
          {hotel?.hotel_address}
        </p>

        {/* Price + Rating */}
        <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/50 p-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              From
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 font-semibold text-green-600">
              <Wallet className="h-4 w-4" />
              {hotel?.price_per_night}
            </p>
          </div>

          <div className="h-8 w-px bg-border" />

          <div className="text-right">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Guest Rating
            </p>
            <p className="mt-0.5 flex items-center justify-end gap-1 font-semibold">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              {hotel?.rating}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 line-clamp-2 min-h-[40px] text-sm leading-5 text-muted-foreground">
          {hotel?.description}
        </p>

        {/* Action */}
        <Link
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            hotel?.hotel_name || "",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block"
        >
          <Button
            variant="outline"
            className="w-full rounded-xl transition-all duration-200 group-hover:border-primary group-hover:text-primary"
          >
            View on Maps
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HotelCardItem;