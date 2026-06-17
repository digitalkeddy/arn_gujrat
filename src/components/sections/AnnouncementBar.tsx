import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="bg-[#c0623a] w-full overflow-hidden relative">
      <div className="flex items-center h-11">

        {/* Scrolling text */}
        <div className="flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((i) => (
              <span key={i} className="flex items-center gap-2.5 px-12 whitespace-nowrap font-serif text-sm text-white font-semibold tracking-wide">
                🔥 <span>Limited Offer:</span>
                <span className="font-bold">Bali 5N/6D from ₹34,999/person</span>
                <span className="opacity-80 font-normal">— Flights + Hotel + Transfers Included!</span>
                <span className="mx-2 opacity-40">✦</span>
                🌴 <span>Book now before seats fill up!</span>
                <span className="mx-2 opacity-40">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* CTA + close */}
        <div className="flex-shrink-0 flex items-center gap-2.5 px-3">
          <a href="tel:+919999999999"
            className="flex items-center gap-1.5 border border-white/70 text-white text-[13px] font-bold font-serif px-4 py-1 rounded-full hover:bg-white hover:text-[#c0623a] transition-colors whitespace-nowrap">
            📞 Call Now
          </a>
          <button onClick={() => setVisible(false)}
            className="text-white/60 hover:text-white text-lg leading-none transition-colors">
            ✕
          </button>
        </div>

      </div>
    </div>
  );
}