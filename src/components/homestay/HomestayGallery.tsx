"use client";

import React, { useState } from "react";

interface HomestayGalleryProps {
  images: string[];
  name: string;
}

export function HomestayGallery({ images, name }: HomestayGalleryProps) {
  const safeImages = images.length > 0 ? images : ["/images/homestay-heritage.jpg"];
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#E9E2D4]">
        <img
          src={safeImages[selectedIndex] ?? safeImages[0]}
          alt={`${name} view ${selectedIndex + 1}`}
          className="h-full w-full object-cover"
        />
      </div>
      {safeImages.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {safeImages.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                selectedIndex === idx
                  ? "border-[#1B4332] ring-2 ring-[#1B4332]/25"
                  : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${name} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

