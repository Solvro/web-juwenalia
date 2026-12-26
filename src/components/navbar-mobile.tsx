import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NAV_LINKS,
  TERMS_AND_CONDITIONS_URL,
  TICKETMASTER_URL,
} from "@/config/data";

interface NavbarMobileProps {
  onOpenChange: (isOpen: boolean) => void;
  isOpened: boolean;
}

export function NavbarMobile({ isOpened, onOpenChange }: NavbarMobileProps) {
  const currentPath = usePathname();
  return (
    <Sheet open={isOpened} onOpenChange={onOpenChange} defaultOpen={false}>
      <SheetTrigger
        onClick={() => {
          onOpenChange(false);
        }}
      >
        <MenuIcon
          className="block"
          size={32}
          strokeWidth={2.5}
          tabIndex={0}
          role="button"
          aria-label="Ikona rozwijanego menu"
          onClick={() => {
            onOpenChange(false);
          }}
          color={currentPath === "/" ? "white" : "black"}
        />
      </SheetTrigger>
      <SheetTitle />
      <SheetContent
        className="max-h-screen"
        closeIcon={
          <div className="grid place-items-center">
            <Image
              src="/buttons/close-button.svg"
              alt="Przycisk do zamkniecia menu"
              width={35}
              height={35}
              onClick={() => {
                onOpenChange(false);
              }}
            />
          </div>
        }
        onOverlayClick={() => {
          onOpenChange(false);
        }}
        aria-describedby={undefined}
      >
        <SheetHeader className="flex space-x-2">
          <Image
            src="/logo.svg"
            alt="Ikonka logo juwenalia 2026"
            width={100}
            height={83}
          />
        </SheetHeader>
        <div className="flex h-full flex-col justify-between pb-32">
          <div className="mt-20 flex flex-col items-start gap-5 text-2xl font-semibold text-black">
            {NAV_LINKS.map(({ name, url, label }, index) => (
              <Link
                href={url}
                aria-label={label}
                className="nav-link link-item"
                key={`key${index.toString()}`}
                onClick={() => {
                  onOpenChange(false);
                }}
              >
                {name}
              </Link>
            ))}
            <Link
              href={TERMS_AND_CONDITIONS_URL}
              aria-label="Regulamin"
              className="nav-link link-item"
              target="_blank"
              rel="noopener noreferrer"
            >
              Regulamin
            </Link>
          </div>

          <Button
            as={Link}
            href={TICKETMASTER_URL}
            className="bg-gradient-main! w-full! py-4! before:bg-black/10! hover:**:text-white!"
            variant="default"
            variantColor="white"
          >
            Bilety
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
