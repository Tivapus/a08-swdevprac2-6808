"use client";

import Image from "next/image";
import styles from "./banner.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

const covers = [
  "/img/cover.jpg",
  "/img/cover2.jpg",
  "/img/cover3.jpg",
  "/img/cover4.jpg",
];

export default function Banner() {
  const [coverIndex, setCoverIndex] = useState(0);
  const router = useRouter();

  const handleBannerClick = () => {
    setCoverIndex((prev) => (prev + 1) % covers.length);
  };

  const handleSelectVenue = () => {
    router.push("/venue");
  };

  return (
    <div className={styles.banner} style={{ position: "relative" }}>
      <Image
        src={covers[coverIndex]}
        alt="Banner Image"
        fill
        style={{ objectFit: "cover", cursor: "pointer" }}
        onClick={handleBannerClick}
        data-testid="banner-image"
      />
      <div className={styles.bannerText}>
        <h2>where every event finds its venue</h2>
      </div>
      <button
        style={{
          position: "absolute",
          bottom: "24px",
          right: "24px",
          padding: "12px 24px",
          borderRadius: "8px",
          background: "#6d9468",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          zIndex: 30,
        }}
        onClick={handleSelectVenue}
      >
        Select Venue
      </button>
    </div>
  );
}