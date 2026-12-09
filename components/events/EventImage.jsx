"use client";

import { useState } from "react";
import { FiImage } from "react-icons/fi";

export default function EventImage({ src, alt, className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <div className={`relative overflow-hidden bg-base-300 ${className}`}>
      {showFallback ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-base-300 to-base-200 text-base-content/40">
          <FiImage className="text-3xl" />
          <span className="text-xs font-medium">Image unavailable</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt || "Event image"}
          onError={() => setFailed(true)}
          loading="lazy"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
