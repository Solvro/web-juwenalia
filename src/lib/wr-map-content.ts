import { fetchData } from "./api";
import { hasEdition } from "./edition";
import type { WrItemPoint, WrItemPolyline, WrLocation } from "./types";

type Coordinates = [number, number];

/** GeoJSON stores the longitude first, Leaflet expects the latitude first. */
const toLatLng = ([longitude, latitude]: Coordinates): Coordinates => [
  latitude,
  longitude,
];

const getDetails = ({ name, description, color }: WrLocation) => ({
  name: name ?? "",
  description: description ?? "",
  color: color ?? "currentColor",
});

export async function fetchWrMapContent() {
  const response = await fetchData<{ data: WrLocation[] }>("items/locations");

  const locations = response.data.filter((item) => hasEdition(item.edition));

  const mapPoints = locations.flatMap((location): WrItemPoint[] =>
    location.isPolyline === true || location.point == null
      ? []
      : [
          {
            ...getDetails(location),
            coordinates: toLatLng(location.point.coordinates),
          },
        ],
  );

  const mapPolylines = locations.flatMap((location): WrItemPolyline[] =>
    location.isPolyline !== true || location.polyline == null
      ? []
      : [
          {
            ...getDetails(location),
            coordinates: location.polyline.coordinates.map((point) =>
              toLatLng(point),
            ),
          },
        ],
  );

  return { mapPoints, mapPolylines };
}
