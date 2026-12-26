import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { API_URL } from "@/config/api";
import type { Organisation } from "@/lib/types";

/** Editors often leave out the scheme, which would make the link relative. */
function toExternalUrl(url: string) {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function OrganisationLink({
  url,
  children,
}: {
  url: string | null;
  children: ReactNode;
}) {
  const className = "group flex gap-2 lg:text-lg xl:text-xl 2xl:text-2xl";
  if (url == null || url.trim() === "") {
    return <div className={className}>{children}</div>;
  }
  return (
    <Link
      href={toExternalUrl(url.trim())}
      className={className}
      target="_blank"
    >
      {children}
    </Link>
  );
}

export function OrganisationDisplay({
  organisations,
}: {
  organisations: Organisation[];
}) {
  return (
    <ul className="grid grid-cols-2 items-center gap-x-4 gap-y-5 pt-8 sm:gap-x-8 md:grid-cols-3 md:gap-x-12 lg:grid-cols-4 lg:gap-x-16 xl:grid-cols-5 xl:gap-x-20 2xl:gap-x-24">
      {organisations.map((organisation, index) => (
        <li
          key={`organiser-${organisation.name ?? String(index)}`}
          className="grid w-full place-items-center"
        >
          <OrganisationLink url={organisation.url}>
            {organisation.logo == null ? (
              organisation.name
            ) : (
              <Image
                src={`${API_URL}/assets/${organisation.logo}`}
                alt={organisation.name ?? ""}
                width={150}
                height={0}
                style={{
                  transform: `scale(${organisation.logoScale ?? "1"})`,
                }}
              />
            )}
          </OrganisationLink>
        </li>
      ))}
    </ul>
  );
}
