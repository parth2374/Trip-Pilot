"use client";

import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/ui/timeline";
import { CalendarDays, Clock, Compass, ExternalLink, MapPin, MessageSquare, Sparkles, Star, Ticket, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import HotelCardItem from "./HotelCardItem";
import PlaceCardItem from "./PlaceCardItem";
import { useTripDetail } from "@/app/provider";
import { TripInfo } from "./ChatBox";

const Itinerary = () => {
  // @ts-ignore
  const { tripDetailInfo, setTripDetailInfo } = useTripDetail();
  const [tripData, setTripData] = useState<TripInfo | null>(null);

  useEffect(() => {
    tripDetailInfo && setTripData(tripDetailInfo);
  }, [tripDetailInfo])

  const data = tripData
    ? [
        {
          title: "Recommended Hotels",
          content: (
            <div>
              {tripData?.hotels.map((hotel, index) => (
                <HotelCardItem hotel={hotel} key={index} />
              ))}
            </div>
          ),
        },
        ...(Array.isArray(tripData.itinerary)
          ? tripData.itinerary
          : [tripData.itinerary]
        ).map((dayData) => ({
          title: `Day ${dayData?.day}`,
          content: (
            <div className="space-y-4">
              {dayData?.best_time_to_visit_day && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Best Time: {dayData.best_time_to_visit_day}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* @ts-ignore */}
                {dayData?.activities?.map((activity, index) => (
                  <PlaceCardItem activity={activity} key={index} />
                ))}
              </div>
            </div>
          ),
        })),
      ]
    : [];
  return (
    <div className="relative w-full h-[83vh] overflow-auto">
      {tripData ? (
        <Timeline data={data} tripData={tripData as any} />
      ) : (
        <EmptyItinerary />
      )}
    </div>
  );
};

const EmptyItinerary = () => {
  return (
    <div className="relative flex min-h-full w-full items-center overflow-hidden px-4 py-8 sm:px-8">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-blue-500/[0.05] blur-3xl" />
        <div className="absolute bottom-[5%] right-[5%] h-80 w-80 rounded-full bg-primary/[0.06] blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* LEFT — Content */}
        <div className="max-w-xl">
          {/* Small label */}
          <div className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            AI TRAVEL PLANNER
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Your next
            <br />
            <span className="text-primary">adventure</span> starts here.
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
            Don't just visit a place. Experience it. Tell our AI where you
            want to go and we'll build a personalized journey around you.
          </p>

          {/* Quick features */}
          <div className="mt-7 flex flex-wrap gap-2">
            <Feature text="Personalized itinerary" />
            <Feature text="Hotels & stays" />
            <Feature text="Things to do" />
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              className="h-12 rounded-xl px-7 shadow-lg shadow-primary/20"
              onClick={() => {
                document
                  .getElementById("chat-box")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Plan my trip in the chat
              <span className="ml-3">→</span>
            </Button>

            <span className="text-xs text-muted-foreground">
              Powered by AI · Takes less than a minute
            </span>
          </div>
        </div>

        {/* RIGHT — Travel Visual */}
        <div className="relative mx-auto h-[400px] w-full max-w-[520px] sm:h-[450px]">
          {/* Route / map background */}
          <div className="absolute inset-4 overflow-hidden rounded-[2rem] border bg-muted/20">
            {/* Fake map grid */}
            <div
              className="absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, currentColor 1px, transparent 1px), linear-gradient(-45deg, currentColor 1px, transparent 1px)",
                backgroundSize: "35px 35px",
              }}
            />

            {/* Decorative route */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 500 420"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M70 330 C120 260 125 180 210 215 C290 250 280 90 390 100"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="7 8"
                className="text-primary/30"
              />

              <path
                d="M100 100 C170 120 150 180 230 160 C300 140 350 200 420 250"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 10"
                className="text-muted-foreground/20"
              />
            </svg>

            {/* Map dots */}
            <span className="absolute left-[17%] top-[23%] h-2 w-2 rounded-full bg-muted-foreground/20" />
            <span className="absolute left-[50%] top-[35%] h-2 w-2 rounded-full bg-muted-foreground/20" />
            <span className="absolute right-[17%] top-[58%] h-2 w-2 rounded-full bg-muted-foreground/20" />
            <span className="absolute left-[27%] bottom-[18%] h-2 w-2 rounded-full bg-muted-foreground/20" />
          </div>

          {/* Destination card — top */}
          <div className="absolute right-0 top-2 w-48 rounded-2xl border bg-background p-3 shadow-xl sm:w-56">
            <div className="relative h-28 overflow-hidden rounded-xl bg-gradient-to-br from-orange-200 via-amber-100 to-blue-100">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl">🏔️</span>
              </div>

              <div className="absolute bottom-2 left-2 rounded-full bg-background/90 px-2 py-1 text-[9px] font-semibold backdrop-blur">
                DESTINATION
              </div>
            </div>

            <div className="mt-3">
              <p className="text-sm font-semibold">Somewhere beautiful</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                <MapPin className="h-3 w-3" />
                Your next destination
              </p>
            </div>
          </div>

          {/* Destination card — bottom left */}
          <div className="absolute bottom-5 left-0 w-52 rounded-2xl border bg-background p-4 shadow-xl sm:w-60">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl">
                ✈️
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  YOUR JOURNEY
                </p>
                <p className="mt-0.5 text-sm font-semibold">
                  Ready to begin
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-primary/20">
                <div className="h-full w-1/3 rounded-full bg-primary" />
              </div>
              <span className="text-[10px] text-muted-foreground">1/3</span>
            </div>
          </div>

          {/* Center location pin */}
          <div className="absolute left-[45%] top-[44%]">
            <div className="relative">
              <div className="absolute -inset-4 animate-ping rounded-full bg-primary/10" />

              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-xl">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Floating sparkle */}
          <div className="absolute left-[5%] top-[12%] flex h-9 w-9 rotate-12 items-center justify-center rounded-xl border bg-background shadow-lg">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>

          {/* Floating calendar */}
          <div className="absolute bottom-[34%] right-[5%] flex h-10 w-10 -rotate-6 items-center justify-center rounded-xl border bg-background shadow-lg">
            <CalendarDays className="h-4 w-4 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Feature = ({ text }: { text: string }) => {
  return (
    <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {text}
    </div>
  );
};

export default Itinerary;