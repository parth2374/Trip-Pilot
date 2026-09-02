"use client";

import { Button } from "@/components/ui/button";
import {
    ArrowBigRightIcon,
  ArrowRight,
  CalendarDays,
  Check,
  Compass,
  Globe2,
  Hotel,
  MapPin,
  MapPinned,
  Plane,
  Sparkles,
  Star,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useUserDetail } from "../provider";
import { useConvex } from "convex/react";
import { api } from "@/convex/_generated/api";
import { TripInfo } from "../create-new-trip/_components/ChatBox";
import MyTripCardItem from "./_components/MyTripCardItem";
import Footer from "../_components/Footer";
import { ThreeDMarqueeDemo } from "../_components/ThreeDMarqueeDemo";

export type Trip = {
    tripId: any,
    tripDetail: TripInfo,
    _id: string
}

const MyTrips = () => {

  const [myTrips, setMyTrips] = useState<Trip[]>([]);
  const { userDetail, setUserDetail } = useUserDetail();
  const convex = useConvex();

  useEffect(() => {
    userDetail && GetUserTrip();
  }, [userDetail])

  const GetUserTrip = async () => {
    const result = await convex.query(api.tripDetail.GetUserTrips, {
        uid: userDetail?._id
    })
    console.log(result);
    setMyTrips(result);
  }

  return (
    <div className="px-5 lg:px-48 pt-10">
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2">
          <span className="h-1 w-8 rounded-full bg-primary" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Your Journeys
          </span>
        </div>

        <h2 className="text-3xl font-bold font-serif tracking-tight text-foreground sm:text-4xl md:text-4xl">
          MY TRIPS
        </h2>

        <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          Revisit your adventures, explore your itineraries, and discover where
          your next journey could take you.
        </p>
      </div>

      {myTrips?.length === 0 && (
        <section className="relative overflow-hidden rounded-[2rem] border bg-background">
          <div className="pointer-events-none absolute -left-40 -top-40 h-[400px] w-[400px] rounded-full bg-primary/[0.07] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-blue-500/[0.06] blur-3xl" />

          <div className="relative grid min-h-[520px] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
              <div className="mb-6 flex w-fit items-center gap-2 rounded-full border bg-background/80 px-3.5 py-2 text-xs font-semibold shadow-sm backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                AI TRAVEL PLANNER
              </div>

              <h2 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Your next
                <br />
                <span className="relative inline-block text-primary">
                  great journey
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 10"
                    fill="none"
                  >
                    <path
                      d="M2 7C45 2 150 2 198 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="text-primary/30"
                    />
                  </svg>
                </span>
                <br />
                starts here.
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">You haven't created a trip yet. Tell our AI where you want to go, what you love, and your budget — we'll turn it into a complete travel experience.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Benefit text="Personalized itinerary" />
                <Benefit text="Curated hotels" />
                <Benefit text="Things to explore" />
                <Benefit text="Smart travel planning" />
              </div>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/create-new-trip">
                  <Button
                    size="lg"
                    className="group h-12 w-full rounded-xl px-7 text-sm font-semibold shadow-xl shadow-primary/20 sm:w-auto"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    Create your first trip
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </Link>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-primary" />
                  Takes less than a minute
                </div>
              </div>
            </div>

            <div className="relative min-h-[430px] overflow-hidden border-t bg-muted/20 lg:min-h-full lg:border-l lg:border-t-0">
              <div
                className="absolute inset-0 opacity-[0.035]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 650 520"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M70 390 C150 300 120 180 260 250 C390 320 350 100 570 130"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="8 9"
                  className="text-primary/30"
                />

                <path
                  d="M30 120 C130 180 190 100 280 160 C390 230 470 170 620 300"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="4 12"
                  className="text-muted-foreground/20"
                />
              </svg>

              <div className="absolute left-[18%] top-[28%] h-2 w-2 rounded-full bg-muted-foreground/20" />
              <div className="absolute left-[48%] top-[44%] h-2 w-2 rounded-full bg-muted-foreground/20" />
              <div className="absolute right-[18%] bottom-[27%] h-2 w-2 rounded-full bg-muted-foreground/20" />

              <div className="absolute left-1/2 top-1/2 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:w-[330px]">
                <div className="relative h-[210px] overflow-hidden rounded-[1.75rem] border bg-gradient-to-br from-sky-200 via-blue-100 to-orange-100 shadow-2xl sm:h-[240px]">
                  <div className="absolute inset-x-0 bottom-0 h-[65%]">
                    <div className="absolute -bottom-10 left-[-10%] h-48 w-72 rotate-[20deg] rounded-[40%] bg-white/70" />
                    <div className="absolute -bottom-14 right-[-20%] h-56 w-80 -rotate-[18deg] rounded-[40%] bg-white/60" />
                    <div className="absolute -bottom-20 left-[25%] h-52 w-80 rotate-[10deg] rounded-[45%] bg-primary/10" />
                  </div>

                  <div className="absolute right-8 top-7 h-12 w-12 rounded-full bg-yellow-300/60 blur-[1px]" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-background/70 shadow-xl backdrop-blur">
                      <Compass
                        className="h-10 w-10 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 rounded-xl border bg-background/90 px-3 py-2 shadow-sm backdrop-blur">
                    <p className="text-[9px] font-bold tracking-[0.15em] text-muted-foreground">
                      NEXT DESTINATION
                    </p>

                    <p className="mt-0.5 text-sm font-semibold">
                      Somewhere beautiful
                    </p>
                  </div>
                </div>

                <div className="absolute -right-5 -top-5 flex items-center gap-2 rounded-xl border bg-background px-3 py-2 shadow-xl sm:-right-8">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500/10">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  </div>

                  <div>
                    <p className="text-xs font-bold">4.9/5</p>
                    <p className="text-[9px] text-muted-foreground">
                      Travel experience
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-7 -left-7 w-52 rounded-2xl border bg-background p-3 shadow-2xl sm:-left-12">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <Plane className="h-4 w-4 text-primary" />
                    </div>

                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Your journey
                      </p>
                      <p className="mt-0.5 text-xs font-bold">
                        Ready to take off
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-1/3 rounded-full bg-primary" />
                    </div>

                    <span className="text-[9px] text-muted-foreground">
                      1/3
                    </span>
                  </div>
                </div>

                <div className="absolute left-[42%] top-[44%]">
                  <div className="relative">
                    <div className="absolute -inset-4 animate-ping rounded-full bg-primary/10" />

                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-xl">
                      <MapPin className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute left-5 top-6 hidden items-center gap-2 rounded-full border bg-background/80 px-3 py-2 text-[10px] font-medium shadow-sm backdrop-blur sm:flex">
                <Globe2 className="h-3.5 w-3.5 text-primary" />
                Explore anywhere
              </div>

              <div className="absolute bottom-6 right-5 hidden items-center gap-2 rounded-full border bg-background/80 px-3 py-2 text-[10px] font-medium shadow-sm backdrop-blur sm:flex">
                <CalendarDays className="h-3.5 w-3.5 text-primary" />
                Your itinerary
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {myTrips?.map((trip, index) => (
            <MyTripCardItem trip={trip} key={index} />
        ))}
      </div>

      <ThreeDMarqueeDemo />
      <Footer />
    </div>
  );
};

const Benefit = ({ text }: { text: string }) => {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <Check className="h-3 w-3 text-primary" />
      </div>
      {text}
    </div>
  );
};

export default MyTrips;