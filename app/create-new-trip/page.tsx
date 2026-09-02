'use client'

import React, { useState } from "react";
import ChatBox from "./_components/ChatBox";
import Itinerary from "./_components/Itinerary";
import GlobalMap from "./_components/GlobalMap";
import { Button } from "@/components/ui/button";
import { Globe2, Plane } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const CreateNewTrip = () => {

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-3 lg:p-10">
      <div>
        <ChatBox />
      </div>
      <div className="relative z-10">
        {activeIndex == 0 ? <Itinerary /> : <GlobalMap />}
        <Tooltip>
          <TooltipTrigger
            className="absolute bottom-8 left-1/2 z-50 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:bg-gray-800"
            onClick={() =>
              setActiveIndex((prev) => (prev === 0 ? 1 : 0))
            }
          >
            {activeIndex === 0 ? (
              <Globe2 className="h-5 w-5" />
            ) : (
              <Plane className="h-5 w-5" />
            )}
          </TooltipTrigger>

          <TooltipContent>
            {activeIndex === 0 ? "Switch to Map" : "Switch to Trip"}
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

export default CreateNewTrip;