// TrustStripIcons.tsx
import { Star, Users, Award, ShieldCheck, Headphones, BadgeIndianRupee } from "lucide-react";

export const TrustStrip = () => {
  const trustItems = [
    {
      icon: Star,
      title: "4.9/5 Rating",
      subtitle: "500+ Google Reviews",
      bgColor: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
    {
      icon: Users,
      title: "2000+ Travelers",
      subtitle: "Sent to Bali since 2018",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: BadgeIndianRupee,
      title: "Best Price Guarantee",
      subtitle: "We match any lower quote",
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    // {
    //   icon: ShieldCheck,
    //   title: "IATA Certified",
    //   subtitle: "Govt. Approved Tour Operator",
    //   bgColor: "bg-purple-100",
    //   iconColor: "text-purple-600",
    // },
    {
      icon: Headphones,
      title: "24/7 Support",
      subtitle: "During your entire trip",
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <section className="bg-[#3A0243] from-slate-50 to-white py-8 px-4 border-y border-slate-200">
      <div className="mx-auto max-w-6xl">
        {/* grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 */}
       <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
  {trustItems.map((item, index) => (
    <div
      key={index}
      className="group flex flex-col items-center text-center p-4 md:p-5 rounded-2xl bg-white/60 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
    >
      {/* Icon Circle */}
      <div
        className={`mb-3 rounded-full ${item.bgColor} p-3 md:p-4 transition-transform duration-300 group-hover:scale-110`}
      >
        <item.icon className={`h-5 w-5 md:h-6 md:w-6 ${item.iconColor}`} />
      </div>

      {/* Title */}
      <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-800 leading-tight">
        {item.title}
      </h3>

      {/* Subtitle */}
      <p className="text-[11px] sm:text-xs md:text-sm text-zinc-700 mt-1 leading-relaxed">
        {item.subtitle}
      </p>
    </div>
  ))}
</div>
      </div>
    </section>
  );
};