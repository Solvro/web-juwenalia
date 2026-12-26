"use client";

import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { useEffect, useRef, useState } from "react";

import { PaddingWrapper } from "@/components/padding-wrapper";
import type { NewsPost } from "@/lib/types";
import { cn } from "@/lib/utils";

import { Button } from "../button";

export function PostPreview({ post }: { post: NewsPost }) {
  const publishedAt = post.date_updated ?? post.date_created;
  const date =
    publishedAt == null
      ? null
      : format(publishedAt, "dd MMMM yyyy", { locale: pl });
  const [showDetails, setShowDetails] = useState(false);
  const contentRef = useRef<HTMLParagraphElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (isMounted && contentRef.current !== null) {
      contentRef.current.innerHTML = post.content ?? "";
    }
  }, [post.content, isMounted]);

  return (
    <PaddingWrapper className="flex w-full flex-col items-start gap-2 py-3 md:flex-row md:justify-between">
      <p className="bg-gradient-alt-6 bg-clip-text text-xs text-transparent md:text-sm lg:text-base">
        {date}
      </p>
      <div className="md:w-3/4 lg:w-2/3">
        <h3 className="text-lg md:text-xl lg:text-2xl">
          {<span className="font-semibold">{post.title}</span>}
        </h3>
        <div className="flex flex-col items-start gap-3">
          <div
            className={cn(
              "ease-&lsqb;cubic-bezier(0.85,0,0.15,1)&rsqb; grid-rows-animate-height-closed invisible grid opacity-0 transition-all",
              {
                "grid-rows-animate-height-open visible opacity-100":
                  showDetails,
              },
            )}
          >
            <p
              ref={contentRef}
              className="mt-6 overflow-hidden whitespace-pre-line"
            />
          </div>
          <Button
            className="cursor-pointer list-none font-light hover:bg-transparent"
            variant="link"
            onClick={() => {
              setShowDetails((old) => !old);
            }}
          >
            {showDetails ? "Zwiń" : "Zobacz więcej"}
          </Button>
        </div>
      </div>
    </PaddingWrapper>
  );
}
