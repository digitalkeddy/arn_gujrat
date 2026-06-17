import { useState } from "react";

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80",
    alt: "Balinese temple reflected in water",
    span: "large",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=600&q=80",
    alt: "Tegallalang rice terraces",
    span: "small",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80",
    alt: "Tanah Lot temple at sunset",
    span: "small",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    alt: "Local artisan at work",
    span: "small",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
    alt: "Diver among tropical fish",
    span: "small",
  },
];

export default function TripPhotos() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-white w-full px-8 py-14 max-w-7xl mx-auto font-serif">
      {/* Header */}
      <div className="mb-8">
        <p
          className="text-xs font-bold tracking-widest uppercase mb-2"
          style={{ color: "#c0623a", fontFamily: "'Georgia', serif" }}
        >
          Trip Photos
        </p>
        <h2
          className="text-4xl font-bold text-gray-900 mb-3 leading-tight"
          style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
        >
          Real Moments from Our Travelers
        </h2>
        <p
          className="text-sm text-gray-500 max-w-sm leading-relaxed"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Every photo tells a story. These were taken on actual ARN Holidays
          Bali tours.
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[480px]">
        {/* Large left image */}
        <div
          className="col-span-1 row-span-2 relative overflow-hidden rounded-2xl cursor-pointer"
          style={{ gridColumn: "1 / 2", gridRow: "1 / 3" }}
          onMouseEnter={() => setHovered(1)}
          onMouseLeave={() => setHovered(null)}
        >
          <img
            src={photos[0].src}
            alt={photos[0].alt}
            className="w-full h-full object-cover transition-transform duration-700 ease-out"
            style={{
              transform: hovered === 1 ? "scale(1.05)" : "scale(1)",
            }}
          />
          <div
            className="absolute inset-0 rounded-2xl transition-opacity duration-300"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.18) 0%, transparent 60%)",
              opacity: hovered === 1 ? 1 : 0,
            }}
          />
        </div>

        {/* Top-right two images */}
        {photos.slice(1, 3).map((photo, i) => (
          <div
            key={photo.id}
            className="relative overflow-hidden rounded-2xl cursor-pointer"
            onMouseEnter={() => setHovered(photo.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out"
              style={{
                transform: hovered === photo.id ? "scale(1.06)" : "scale(1)",
              }}
            />
            <div
              className="absolute inset-0 rounded-2xl transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.15) 0%, transparent 60%)",
                opacity: hovered === photo.id ? 1 : 0,
              }}
            />
          </div>
        ))}

        {/* Bottom-right two images */}
        {photos.slice(3, 5).map((photo) => (
          <div
            key={photo.id}
            className="relative overflow-hidden rounded-2xl cursor-pointer"
            onMouseEnter={() => setHovered(photo.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out"
              style={{
                transform: hovered === photo.id ? "scale(1.06)" : "scale(1)",
              }}
            />
            <div
              className="absolute inset-0 rounded-2xl transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.15) 0%, transparent 60%)",
                opacity: hovered === photo.id ? 1 : 0,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}