import { MaximizeIcon } from "lucide-react";
import Image from "next/image";

import type { MapLevel } from "@/lib/types";

import { Button } from "../button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

export function MapEnlargementButton({
  currentView,
}: {
  currentView: MapLevel;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="default"
          className="hidden w-max items-center rounded-lg lg:flex [&_svg]:size-6"
        >
          <div className="flex flex-row gap-2">
            <MaximizeIcon />
            <span className="normal-case">Powiększ</span>
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent className="top-1/2 left-1/2 max-w-[95vw] -translate-x-1/2 -translate-y-1/2">
        <DialogHeader className="">
          <DialogTitle className="mt-8 mb-2 text-center">
            {currentView.description}
          </DialogTitle>
          <DialogDescription className="relative h-[85vh] w-full">
            <Image
              src={currentView.image.src}
              alt={currentView.image.alt}
              fill
              className="rounded-3xl object-contain"
            />
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
