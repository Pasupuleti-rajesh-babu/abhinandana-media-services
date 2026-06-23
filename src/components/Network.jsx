import { useState } from "react";
import { ArrowRightIcon } from "./Icons";
import {
  andhraPradeshPath,
  markerCoordinates,
  regionalMapViewBox,
  telanganaPath,
} from "./regionalMapGeometry";

const locations = [
  { city: "Hyderabad", address: "Amrutha Villa Apartment, Somajiguda", ...markerCoordinates.Hyderabad },
  { city: "Visakhapatnam", address: "Srinagar, behind Rama Talkies", ...markerCoordinates.Visakhapatnam },
  { city: "Vijayawada", address: "Opp. Raghavaya Park, Governorpet", ...markerCoordinates.Vijayawada },
  { city: "Rajahmundry", address: "Royal City Apartment, T. Nagar", ...markerCoordinates.Rajahmundry },
  { city: "Kakinada", address: "Ramaraopeta", ...markerCoordinates.Kakinada },
  { city: "Tirupati", address: "TML By-Pass Road", ...markerCoordinates.Tirupati },
  { city: "Nidadavolu", address: "West Godavari", ...markerCoordinates.Nidadavolu },
];

export function Network() {
  const [selectedCity, setSelectedCity] = useState(locations[0].city);
  const selected = locations.find((location) => location.city === selectedCity) ?? locations[0];

  return (
    <section className="network-section" id="network">
      <div className="page-shell network-layout">
        <div className="network-heading">
          <p className="section-label section-label-accent">Regional presence</p>
          <h2>
            Seven centres.
            <br />
            One regional
            <br />
            media network.
          </h2>
        </div>
        <div className="city-list" aria-label="Office locations">
          {locations.map((location) => (
            <button
              aria-pressed={selectedCity === location.city}
              className={selectedCity === location.city ? "is-active" : ""}
              key={location.city}
              onClick={() => setSelectedCity(location.city)}
              type="button"
            >
              <span>{location.city}</span>
              <ArrowRightIcon />
            </button>
          ))}
        </div>
        <div className="network-map" aria-label="Andhra Pradesh and Telangana office network">
          <svg aria-labelledby="regional-map-title regional-map-desc" role="img" viewBox={regionalMapViewBox}>
            <title id="regional-map-title">Andhra Pradesh and Telangana office network</title>
            <desc id="regional-map-desc">
              Real state-boundary outline with markers for Abhinandana Media Services locations.
            </desc>
            <path className="state-shape state-shape-ap" d={andhraPradeshPath} />
            <path className="state-shape state-shape-telangana" d={telanganaPath} />
            <text className="map-region-label map-region-label-telangana" x="24" y="45">Telangana</text>
            <text className="map-region-label map-region-label-andhra" x="55" y="95">Andhra Pradesh</text>
            {locations.slice(1).map((location) => (
              <line
                className="map-line"
                key={`line-${location.city}`}
                x1={locations[0].x}
                x2={location.x}
                y1={locations[0].y}
                y2={location.y}
              />
            ))}
            {locations.map((location) => (
              <g
                className={selectedCity === location.city ? "map-marker is-active" : "map-marker"}
                key={location.city}
              >
                <circle
                  className="map-dot"
                  cx={location.x}
                  cy={location.y}
                  r={selectedCity === location.city ? 2.6 : 1.45}
                />
                <text
                  className="map-city-label"
                  textAnchor={location.x > 78 ? "end" : "start"}
                  x={location.x + (location.x > 78 ? -3.4 : 3.4)}
                  y={location.y - 2.8}
                >
                  {location.city}
                </text>
              </g>
            ))}
          </svg>
          <div className="map-caption">
            <span>Selected centre</span>
            <strong>{selected.city}</strong>
            <p>{selected.address}</p>
            <small>Boundary outline simplified from public state map data.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
