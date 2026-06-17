// PackageDetails.tsx
import { CheckCircle2, XCircle } from "lucide-react";

export const PackageDetails = () => {
  return (
    <section className="bg-white py-12 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            What's Included & Excluded
          </h2>
          <div className="mt-2 h-1 w-20 bg-[#620E98] mx-auto rounded-full"></div>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Inclusions Card */}
          <div className="rounded-2xl border border-green-200 bg-gradient-to-br from-green-50/50 to-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-full bg-green-100 p-2">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-700">Inclusions</h3>
            </div>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Round-trip economy flights from Delhi/Mumbai</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Hotel accommodation (4-star / as per package)</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Daily breakfast at hotel</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">All airport and sightseeing transfers</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">All sightseeing as per itinerary</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Bali Visa on Arrival assistance</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Mineral water in vehicle daily</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Kecak Fire Dance entry tickets</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">24/7 travel helpline support</span>
              </li>
            </ul>
          </div>

          {/* Exclusions Card */}
          <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50/50 to-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="rounded-full bg-red-100 p-2">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-red-700">Exclusions</h3>
            </div>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Lunches and dinners (unless specified)</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Water sports charges</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Spa & personal activities</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Visa on arrival fee (~₹2,000)</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Travel insurance (recommended)</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Personal expenses & tips</span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm md:text-base">Optional activity add-ons</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Note Banner */}
        <div className="mt-8 rounded-xl bg-[#cf9fed] border border-[#620E98] p-4 text-center">
          <p className="text-sm text-black">
            ⚡ <span className="font-semibold">Note:</span> Terms & conditions apply. Visa fee is payable directly at Bali airport.
          </p>
        </div>
      </div>
    </section>
  );
};