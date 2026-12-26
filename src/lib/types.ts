import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

import type { ORGANISATION_ROLES } from "@/config/data";

// #region --- CMS collections ---
// Directus lets editors leave every field empty unless it is marked as required,
// so these types follow the CMS schema rather than what is usually filled in.
type Edition = string[] | null;

export interface ArtistProps {
  id: number;
  name: string | null;
  description: string | null;
  image: string | null;
  instagramUrl: string | null;
  spotifyUrl: string | null;
  isPopular: boolean | null;
  events: ArtistEvent[];
  edition: Edition;
}

interface ArtistEvent {
  id: number;
  events_id: {
    id: number;
    start_time: string | null;
    location: EventLocation | null;
    day: { id: number; date: string | null } | null;
  } | null;
}

interface EventLocation {
  id: number;
  name: string | null;
}

interface EventArtist {
  id: number;
  artists_id: { id: number; name: string | null } | null;
}

export interface EventProps {
  id: number;
  start_time: string | null;
  end_time: string | null;
  location: EventLocation | null;
  artists: EventArtist[];
  name: string | null;
  edition: Edition;
}

export interface DayProps {
  id: number;
  events: EventProps[];
  date: string | null;
  edition: Edition;
}

export interface WrLocation {
  id: number;
  name: string | null;
  description: string | null;
  color: string | null;
  point: GeoJSONPoint | null;
  polyline: GeoJSONPolyline | null;
  isPolyline: boolean | null;
  edition: Edition;
}
// #endregion

export interface NoDataInfoProps {
  errorTitle?: string;
  errorMessage: string;
}

export interface SearchPhrase {
  uuid: string;
  word: string;
  startDate: string;
  intervalHours: number;
}

/** A phrase as saved in the CMS, where it may still be incomplete. */
export type SearchPhraseDraft = Pick<SearchPhrase, "uuid"> & {
  [Key in Exclude<keyof SearchPhrase, "uuid">]: SearchPhrase[Key] | null;
};

export interface NewsPost {
  id: number;
  date_created: string | null;
  date_updated: string | null;
  title: string;
  content: string | null;
  edition: Edition;
}

// #region --- About Us Page ---
type ParseInt<T> = T extends `${infer N extends number}` ? N : never;
export type ArrayIndex<T extends readonly unknown[]> = ParseInt<
  Exclude<keyof T, keyof []>
>;

type OrganisationRole = keyof typeof ORGANISATION_ROLES;

export interface Organisation {
  name: string | null;
  url: string | null;
  logo: string | null;
  logoScale: string | null;
  role: (typeof ORGANISATION_ROLES)[OrganisationRole] | null;
}

export interface Person {
  name: string | null;
  title?: string | null;
  generalRole?: string;
  image?: string | null;
  role: string | null;
  isCreator?: boolean;
}
// #endregion

export interface Faq {
  id: number;
  question: string | null;
  answer: string | null;
  edition: Edition;
}

// #region --- Map types ---
export interface MapLevel {
  name: "Outside" | "Ground Floor" | "Floor 1" | "Floor -1";
  description: string;
  icon: ReactNode;
  image: {
    src: StaticImageData;
    alt: string;
  };
  nodes: {
    name: string;
    color: string;
  }[];
}

export interface MapFloorsButtonProps {
  level: MapLevel;
  active: boolean;
  onClick: () => void;
}

export interface NavLink {
  url: string;
  name: string;
  label: string;
}

export interface GeoJSONPoint {
  type: "Point";
  coordinates: [number, number];
}

export interface GeoJSONPolyline {
  type: "LineString";
  coordinates: [number, number][];
}
export interface WrItemPoint {
  name: string;
  description: string;
  color: string;
  coordinates: [number, number];
}

export interface WrItemPolyline {
  name: string;
  description: string;
  color: string;
  coordinates: [number, number][];
}

export interface LeafletElement extends Element {
  _leaflet_id?: string | null;
}
// #endregion
