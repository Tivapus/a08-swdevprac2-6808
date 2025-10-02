"use client";

import Image from "next/image";

const venueDetails = new Map([
  [
    "001",
    {
      name: "The Bloom Pavilion",
      imgSrc: "/img/bloom.jpg",
    },
  ],
  [
    "002",
    {
      name: "Spark Space",
      imgSrc: "/img/sparkspace.jpg",
    },
  ],
  [
    "003",
    {
      name: "The Grand Table",
      imgSrc: "/img/grandtable.jpg",
    },
  ],
]);

export default async function VenueDetailPage({params}: {params: Promise<{vid: string}>}) {
    const { vid } = await params;
    const venue = venueDetails.get(vid);

    if (!venue) {
        return <div>Venue not found</div>;
    }

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", padding: "32px" }}>
        <Image src={venue.imgSrc} alt={venue.name} width={400} height={300} />
        <h1>{venue.name}</h1>
        </div>
    );
}