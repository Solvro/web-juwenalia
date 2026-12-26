import { PaddingWrapper } from "@/components/padding-wrapper";
import type { EventProps } from "@/lib/types";

import { HorizontalRule } from "../horizontal-rule";

export function Day({ event, isOn }: { event: EventProps; isOn: boolean }) {
  return (
    <div>
      <HorizontalRule className="opacity-40" />
      <PaddingWrapper className="flex flex-col justify-between sm:flex-row sm:items-center sm:space-x-20 sm:py-6 md:py-4">
        <div className="flex flex-col">
          {isOn ? (
            <div className="animate-moving-gradient bg-gradient-main my-1 flex max-w-32 items-center justify-center rounded-md bg-size-[200%_200%] py-[5px]">
              <div className="animate-pulsating-circle mx-1 h-1.5 w-1.5 rounded-full bg-white"></div>
              <p className="text-[10px] font-black text-white">WŁAŚNIE TRWA</p>
            </div>
          ) : null}
          {event.artists.length > 0 ? (
            <ul>
              {event.artists.map((artist) => (
                <li
                  key={artist.id}
                  className="text-l py-1 sm:text-xl md:text-2xl xl:text-3xl"
                >
                  {artist.artists_id.name}
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-l md:text-2xl xl:text-3xl">{event.name}</div>
          )}
          <div className="md:text-l text-xs font-light sm:text-sm xl:text-xl">
            {event.location.name}
          </div>
        </div>
        <div className="text-l mt-4 flex-none text-left font-semibold sm:mt-0 sm:text-right sm:text-xl md:text-2xl xl:text-3xl">
          <h2>
            {event.end_time == null
              ? event.start_time.split(":").slice(0, 2).join(":")
              : `${event.start_time.split(":").slice(0, 2).join(":")}-${event.end_time.split(":").slice(0, 2).join(":")}`}
          </h2>
        </div>
      </PaddingWrapper>
    </div>
  );
}
