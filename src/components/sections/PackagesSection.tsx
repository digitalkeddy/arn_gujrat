// import { motion } from "framer-motion";
// import { CheckCircle } from "lucide-react";
// import { Package } from "../../types";

// interface PackagesSectionProps {
//   packages: Package[];
//   phone: string;
//   openQuote: (packageName?: string) => void;
// }

// export const PackagesSection = ({ packages, phone, openQuote }: PackagesSectionProps) => {
//   return (
//     <section id="packages" className="bg-gradient-to-b from-[#fff3dd] to-white py-16 sm:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="mb-12 text-center">
//           <p className="font-black uppercase tracking-[0.3em] text-orange-500">
//             Best Selling Tour Packages
//           </p>
//           <h2 className="mt-3 text-3xl font-black sm:text-5xl">
//             Bali Holiday Packages
//           </h2>
//         </div>

//         <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
//           {packages.map((pkg, index) => (
//             <motion.div
//               key={pkg.title}
//               initial={{ opacity: 0, y: 35 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.04 }}
//               whileHover={{ y: -10 }}
//               className="group overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-orange-100 transition hover:shadow-2xl"
//             >
//               <div className="relative h-64 overflow-hidden">
//                 <img
//                   src={pkg.image}
//                   alt={pkg.title}
//                   className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

//                 <span className="absolute left-4 top-4 rounded-full bg-orange-500 px-4 py-2 text-xs font-black text-white">
//                   {pkg.tag}
//                 </span>

//                 <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-black text-slate-950">
//                   {pkg.duration}
//                 </span>
//               </div>

//               <div className="p-6">
//                 <h3 className="text-2xl font-black">{pkg.title}</h3>

//                 <div className="mt-3 flex items-end justify-between gap-3">
//                   <span className="text-sm font-bold text-slate-500">Starting From</span>
//                   <span className="text-3xl font-black text-orange-500">{pkg.price}</span>
//                 </div>

//                 <div className="mt-5 space-y-2">
//                   {pkg.inclusions.slice(0, 6).map((item) => (
//                     <p key={item} className="flex gap-2 text-sm text-slate-600">
//                       <CheckCircle className="mt-0.5 shrink-0 text-green-500" size={17} />
//                       {item}
//                     </p>
//                   ))}
//                 </div>

//                 <div className="mt-6 grid grid-cols-2 gap-3">
//                   <a
//                     href={`tel:+91${phone}`}
//                     className="rounded-full bg-slate-950 px-4 py-3 text-center text-sm font-black text-white transition hover:bg-slate-800"
//                   >
//                     Call
//                   </a>

//                   <button
//                     onClick={() => openQuote(pkg.title)}
//                     className="rounded-full bg-orange-500 px-4 py-3 text-center text-sm font-black text-white transition hover:bg-orange-600"
//                   >
//                     Free Quote
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };


import { motion } from "framer-motion";
import { CheckCircle, Phone, MessageCircle, Eye, Calendar, MapPin, Users, Coffee, Car, Hotel, Clock, Award, Flame } from "lucide-react";
import { Package } from "../../types";

interface PackagesSectionProps {
  packages: Package[];
  phone: string;
  openQuote: (packageName?: string) => void;
}

export const PackagesSection = ({ packages, phone, openQuote }: PackagesSectionProps) => {
  // Helper function to get icon based on inclusion text
  const getInclusionIcon = (text: string) => {
    if (text.toLowerCase().includes("hotel") || text.toLowerCase().includes("accommodation")) 
      return <Hotel size={16} className="text-purple-500" />;
    if (text.toLowerCase().includes("breakfast") || text.toLowerCase().includes("meal")) 
      return <Coffee size={16} className="text-amber-600" />;
    if (text.toLowerCase().includes("transfer")) 
      return <Car size={16} className="text-blue-500" />;
    if (text.toLowerCase().includes("sightseeing")) 
      return <Eye size={16} className="text-emerald-500" />;
    if (text.toLowerCase().includes("safari") || text.toLowerCase().includes("gir")) 
      return <Award size={16} className="text-orange-500" />;
    return <CheckCircle size={16} className="text-green-500" />;
  };

  return (
    <section id="packages" className="bg-gradient-to-br from-[#faf6f0] via-white to-[#f5efe7] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3A0243]/10 to-purple-100 px-4 py-2"
          >
            <Flame size={16} className="text-orange-500" />
            <span className="text-xs font-black uppercase tracking-wider text-[#3A0243]">
              Best Selling Gujarat Tour Packages
            </span>
          </motion.div>
          <h2 className="mt-4 text-3xl font-black text-slate-800 sm:text-5xl">
            Explore <span className="bg-gradient-to-r from-[#3A0243] to-purple-600 bg-clip-text text-transparent">Gujarat</span> With ARN Holidays
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-500">
            Spiritual journeys, wildlife adventures, and cultural experiences across the heart of Western India
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -12 }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-200/50"
            >
              {/* Premium Border Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#3A0243] via-purple-500 to-[#3A0243] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ padding: '2px', borderRadius: '1.5rem', mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
              
              <div className="relative bg-white rounded-3xl overflow-hidden">
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Tag Badge */}
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#3A0243] to-purple-700 px-3 py-1.5 text-xs font-black text-white shadow-lg">
                    <Award size={12} />
                    {pkg.tag}
                  </span>

                  {/* Duration Badge */}
                  <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1.5 text-sm font-black text-slate-800 shadow-lg">
                    <Clock size={14} className="text-[#3A0243]" />
                    {pkg.duration}
                  </span>

                  {/* Price Badge on Image */}
                  <div className="absolute bottom-4 right-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-right shadow-lg">
                    <span className="text-[10px] font-bold uppercase text-white/80">Starting From</span>
                    <p className="text-xl font-black leading-tight text-white">{pkg.price}</p>
                  </div>
                </div>

                <div className="p-5">
                  {/* Title */}
                  <h3 className="text-xl font-black text-slate-800 leading-tight">{pkg.title}</h3>
                  
                  {/* Route/Highlights */}
                  <div className="mt-2 flex items-start gap-1.5">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-[#3A0243]" />
                    <p className="text-xs text-slate-500 line-clamp-1">
                      {pkg.inclusions.find(i => i.includes("-") || i.includes("→")) || pkg.inclusions[0]}
                    </p>
                  </div>

                  {/* Inclusions Grid */}
                  <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2">
                    {pkg.inclusions.slice(0, 6).map((item) => (
                      <div key={item} className="flex items-center gap-1.5">
                        {getInclusionIcon(item)}
                        <span className="text-xs text-slate-600 truncate">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="my-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={`tel:+91${phone}`}
                      className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-black text-white transition hover:bg-slate-800 hover:scale-105"
                    >
                      <Phone size="16" />
                      <span className="hidden sm:inline">Call</span>
                    </a>

                    <a
                      href={`https://wa.me/${phone}?text=Hi%2C%20I'm%20interested%20in%20your%20${encodeURIComponent(pkg.title)}%20package.%20Please%20share%20more%20details.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-3 py-2.5 text-sm font-black text-white transition hover:scale-105"
                    >
                      <MessageCircle size="16" />
                      {/* <span className="hidden sm:inline">WhatsApp</span> */}
                    </a>

                    <button
                      onClick={() => openQuote(pkg.title)}
                      className="flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#3A0243] to-purple-700 px-3 py-2.5 text-sm font-black text-white transition hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
                    >
                      <Eye size="16" />
                      <span className="hidden sm:inline">View</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};