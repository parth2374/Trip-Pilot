import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { suggestions } from "@/app/_components/Hero";

const EmptyBoxState = ({ onSelectOption }: any) => {
  return (
    <section className="relative flex min-h-[45vh] w-full items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      {/* Ambient background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px] sm:h-[420px] sm:w-[420px] sm:blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">

        {/* Luxury accent */}
        <div className="mb-6 flex w-full items-center justify-center gap-2.5 sm:mb-8 sm:gap-4">
          <span className="h-px w-6 bg-primary/50 sm:w-12" />

          <div className="flex shrink-0 items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.25em] text-primary sm:gap-2 sm:text-[10px] sm:tracking-[0.3em]">
            <Sparkles
              className="h-3 w-3 sm:h-3.5 sm:w-3.5"
              strokeWidth={1.5}
            />
            Your journey awaits
          </div>

          <span className="h-px w-6 bg-primary/50 sm:w-12" />
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-[2.7rem] font-medium leading-[1.02] tracking-[-0.045em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Where will
          <br />
          <span className="italic text-primary">you go next?</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-[90%] text-xs leading-6 text-muted-foreground sm:mt-7 sm:max-w-xl sm:text-sm sm:leading-7 md:text-base md:leading-8">
          Every remarkable journey begins with a single idea.
          <br className="hidden sm:block" />
          Tell us yours, and let us craft the rest.
        </p>

        {/* Suggestion heading */}
        <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60 sm:mt-10 sm:text-xs">
          <span>Try something like</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-primary"
            strokeWidth={1.5}
          />
        </div>

        {/* Suggestions */}
        <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2 px-1 sm:mt-5 sm:gap-2.5 md:max-w-4xl">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSelectOption(suggestion.title)}
              type="button"
              className="group flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-2 text-xs text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-primary hover:text-primary-foreground active:scale-[0.97] sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <span className="shrink-0 transition-colors duration-300 group-hover:text-primary-foreground">
                {suggestion.icon}
              </span>

              <span className="whitespace-nowrap">
                {suggestion.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmptyBoxState;