"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { business } from "@/lib/content";

// The coordinates are the pin returned by the business-supplied Google Maps URL.
const embed = "https://maps.google.com/maps?q=10.1279350,76.6061630&z=16&output=embed";

export function Location() {
  const section = useRef<HTMLElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setLoad(true); observer.disconnect(); }
    }, { rootMargin: "200px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  return <section id="location" ref={section} className="location-section" aria-labelledby="location-title">
    <div className="shell location-map">
      <div className="location-map-caption">
        <div><h2 id="location-title">Visit Srishty Interiors</h2><p>{business.address}</p></div>
        <a href={business.maps} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16}/></a>
      </div>
      <div className="map-frame">{load
        ? <iframe title="Srishty Interiors location in Kottapady" src={embed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
        : <button type="button" onClick={() => setLoad(true)}><MapPin size={18}/> Show map</button>}
      </div>
    </div>
  </section>;
}
