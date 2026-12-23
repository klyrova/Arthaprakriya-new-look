import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import { ArrowRight } from "lucide-react";
import { fetchPublicCities } from "@/lib/public-cms";

import "./city-selector.css";

export type SupportedCity = string;

type LandmarkIcon = ComponentType<SVGProps<SVGSVGElement>>;

type CityOption = {
  name: SupportedCity;
  description: string;
  shortDescription: string;
  Icon: LandmarkIcon;
};

function AmaravatiStupaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" {...props}>
      <path d="M60 11v17m-5-12h10M57 11h6" />
      <path d="M35 51c0-14 11-24 25-24s25 10 25 24" />
      <path d="M32 51h56M36 59h48M32 68h56M38 59v9m12-9v9m20-9v9m12-9v9" />
      <path d="M38 68v9m12-9v9m20-9v9m12-9v9M28 78h64M34 78v7m52-7v7M24 86h72" />
      <circle cx="45" cy="43" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="75" cy="43" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="60" cy="35" r="2" fill="#2fb6d6" stroke="none" />
    </svg>
  );
}

function VidhanaSoudhaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" {...props}>
      <path d="M60 16v9m-4-9h8" />
      <path d="M46 47c0-11 6-20 14-20s14 9 14 20M51 47c0-7 4-13 9-13s9 6 9 13" />
      <path d="M25 51h70M31 51v8m58-8v8M22 59h76M27 59v27m66-27v27M22 86h76M17 92h86" />
      <path d="M37 59v27m10-27v27m26-27v27m10-27v27M27 67h66M27 77h66" />
      <circle cx="35" cy="55" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="85" cy="55" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="60" cy="22" r="2" fill="#2fb6d6" stroke="none" />
    </svg>
  );
}

function ChennaiGopuramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" {...props}>
      <path d="M60 14v10m-4-10h8" />
      <path d="M50 37h20l-3-8H53l-3 8Zm-5 11h30l-5-11H50l-5 11Zm-6 12h42l-6-12H45l-6 12Zm-6 13h54l-6-13H39l-6 13Z" />
      <path d="M29 73h62v13H29zM24 86h72v7H24z" />
      <path d="M55 93V79c0-4 2-7 5-7s5 3 5 7v14M45 79v7m30-7v7" />
      <circle cx="60" cy="33" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="47" cy="55" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="73" cy="55" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="40" cy="68" r="2" fill="#2fb6d6" stroke="none" />
      <circle cx="80" cy="68" r="2" fill="#2fb6d6" stroke="none" />
    </svg>
  );
}

export function CitySelector({ onSelect }: { onSelect: (city: SupportedCity) => void }) {
  const [selectedCity, setSelectedCity] = useState<SupportedCity | null>(null);
  const [cities, setCities] = useState<CityOption[]>([]);

  useEffect(() => {
    let active = true;
    fetchPublicCities()
      .then((rows) => {
        if (!active) return;
        setCities(rows.map((city) => ({
          name: city.name,
          description: `Explore colleges in ${city.name}.`,
          shortDescription: city.name,
          Icon:
            /bengaluru/i.test(city.name)
              ? VidhanaSoudhaIcon
              : /chennai/i.test(city.name)
                ? ChennaiGopuramIcon
                : AmaravatiStupaIcon,
        })));
      })
      .catch(() => setCities([]));
    return () => {
      active = false;
    };
  }, []);

  const selectCity = (city: SupportedCity) => {
    setSelectedCity(city);
    onSelect(city);
  };

  return (
    <section className="city-selector-section" aria-labelledby="city-selector-title">
      <div className="city-selector-content">
        <div className="city-selector-heading">
          <h2 id="city-selector-title">Choose your city</h2>
          <p className="city-selector-description-desktop">
            Select a region to filter featured colleges and local advisors.
          </p>
          <p className="city-selector-description-mobile">
            Tap a region to filter featured colleges.
          </p>
        </div>
        <div className="city-selector-grid">
          {cities.map(({ name, description, shortDescription, Icon }) => (
            <button
              type="button"
              className={`city-selector-card${selectedCity === name ? " is-selected" : ""}`}
              key={name}
              onClick={() => selectCity(name)}
              aria-label={`Choose ${name}`}
              aria-pressed={selectedCity === name}
            >
              <span className="city-selector-icon-wrap">
                <Icon className="city-selector-icon" aria-hidden="true" focusable="false" />
              </span>
              <span className="city-selector-copy">
                <span className="city-selector-name">{name}</span>
                <span className="city-selector-description city-selector-description-full">
                  {description}
                </span>
                <span className="city-selector-description city-selector-description-short">
                  {shortDescription}
                </span>
              </span>
              <ArrowRight className="city-selector-arrow" size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
