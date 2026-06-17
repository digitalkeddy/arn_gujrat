

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { ArrowRight, MessageCircle, X } from "lucide-react";
// import { BASE_URL } from "../../utils/BaseUrl";
// import { useNavigate } from "react-router-dom";

// interface HeroSectionProps {
//   openQuote: () => void;
// }

// export const HeroSection = ({ openQuote }: HeroSectionProps) => {
//   // Add state declarations
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setNumber] = useState("");
//   const [message, setMessage] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();
//   // Success popup state
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Basic validation
//     if (!phone.trim()) {
//       alert("Phone number is required");
//       return;
//     }

//     setIsSubmitting(true);

//     const formData = {
//       name,
//       email,
//       phone,
//       message,
//     };

//     try {
//       const apiUrl = BASE_URL;
//       const res = await fetch(`${apiUrl}/api/contact`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         // Show success popup instead of alert
//         setShowSuccessPopup(true);
        
//         // Reset form
//         setName("");
//         setEmail("");
//         setNumber("");
//         setMessage("");
        
//         // Auto-hide popup after 5 seconds
//         setTimeout(() => {
//           setShowSuccessPopup(false);
//         }, 5000);
//         navigate("/thank?destination=bali")
//       } else {
//         alert(data.message || "Something went wrong");
//       }
//     } catch (error) {
//       console.error("Submission error:", error);
//       alert("Server Error. Please try again later.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section className="relative flex min-h-screen items-center pt-20">
//       {/* Success Popup */}
//       {showSuccessPopup && (
//         <motion.div
//           initial={{ opacity: 0, y: -50 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -50 }}
//           className="fixed top-5 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2"
//         >
//           <div className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 p-4 shadow-2xl">
//             <div className="flex items-start gap-3">
//               <div className="flex-shrink-0">
//                 <CheckCircle size={24} className="text-white" />
//               </div>
//               <div className="flex-1">
//                 <h3 className="font-bold text-white">Thank You!</h3>
//                 <p className="mt-1 text-sm text-white/90">
//                   Your enquiry has been submitted successfully. Our team will contact you shortly.
//                 </p>
//               </div>
//               <button
//                 onClick={() => setShowSuccessPopup(false)}
//                 className="flex-shrink-0 text-white/80 hover:text-white"
//               >
//                 <X size={20} />
//               </button>
//             </div>
//           </div>
//         </motion.div>
//       )}

//       {/* Background Image */}
//       <img
//         src="https://images.pexels.com/photos/11835216/pexels-photo-11835216.jpeg"
//         alt="Bali Tour Package"
//         className="absolute inset-0 h-full w-full object-cover"
//       />
      
//       {/* Dark Overlay for mobile - improves text readability */}
//       <div className="absolute inset-0 bg-black/50 md:bg-black/30"></div>
      
//       <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
//         {/* Left column content - Mobile responsive text colors */}
//         <motion.div
//           initial={{ opacity: 0, y: 35 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="text-white md:text-white"
//         >
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-wider backdrop-blur-md sm:text-sm">
//             Lowest Price Guaranteed
//           </div>
          
//           <h1 className="max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
//             Bali Tour Packages From India{" "}
//             <span className="bg-gradient-to-r from-orange-300 to-yellow-400 bg-clip-text text-transparent">
//               ARN Holidays
//             </span>
//           </h1>
          
//           <p className="mt-5 max-w-2xl text-sm leading-7 text-white/90 sm:text-base md:text-lg">
//             {/* Book Bali honeymoon, family and private tour packages with 4-star
//             hotels, breakfast, water sports, sightseeing and airport transfers. */}
//             Explore all-inclusive Bali holiday packages from India. 4N/5D to 10N/11D options for couples, families & groups. Customized itineraries. Call now!
//           </p>
          
//           <div className="mt-8 flex flex-col gap-4 sm:flex-row">
//             <a
//               href="#packages"
//               className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-black text-slate-950 shadow-xl transition hover:-translate-y-1 sm:px-8 sm:py-4"
//             >
//               View Packages
//               <ArrowRight className="transition group-hover:translate-x-1" size={18} />
//             </a>
//             <button
//               onClick={() => openQuote()}
//               className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 font-black text-white shadow-xl shadow-orange-500/30 transition hover:-translate-y-1 sm:px-8 sm:py-4"
//             >
//               <MessageCircle size={18} />
//               Get Free Quote
//             </button>
//           </div>
          
//           {/* Features Grid - Mobile Responsive */}
//           <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
//             {[
//               { name: "Hotels", emoji: "🏨", detail: "4★ Accommodation" },
//               { name: "Transfers", emoji: "🚗", detail: "Private Vehicle" },
//               { name: "Water Sports", emoji: "🏄‍♂️", detail: "Parasailing + Jet Ski" },
//               { name: "Honeymoon", emoji: "💑", detail: "Special Deals" }
//             ].map((item) => (
//               <motion.div
//                 key={item.name}
//                 whileHover={{ y: -6 }}
//                 className="rounded-2xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-md sm:p-4"
//               >
//                 <div className="mb-1 text-2xl sm:mb-2 sm:text-3xl">{item.emoji}</div>
//                 <div className="text-xs font-bold sm:text-sm">{item.name}</div>
//                 <div className="mt-1 text-[10px] text-white/70 sm:mt-1 sm:text-xs">{item.detail}</div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Form Card - Mobile Responsive */}
//         <motion.div
//           initial={{ opacity: 0, y: 35 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="rounded-2xl border border-white/30 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[2rem] sm:p-5 md:p-8"
//         >
//           <h2 className="text-xl font-black sm:text-2xl">Plan Your Bali Trip</h2>
//           <p className="mt-2 text-xs text-slate-500 sm:text-sm">
//             Get custom itinerary, best price and instant callback.
//           </p>

//           <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
//             <input
//               type="text"
//               placeholder="Your Name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3"
//             />

//             <input
//               type="email"
//               placeholder="Your Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3"
//             />

//             <input
//               type="tel"
//               placeholder="Your Number *"
//               required
//               value={phone}
//               onChange={(e) => setNumber(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3"
//             />

//             <textarea
//               placeholder="Your Message"
//               rows={3}
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3 sm:rows-4"
//             />

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 text-sm font-black text-white shadow-lg shadow-orange-300/50 transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base"
//             >
//               {isSubmitting ? "Submitting..." : "Get Free Bali Quote"}
//             </button>
//           </form>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// // CheckCircle component
// const CheckCircle = ({ size, className }: { size: number; className: string }) => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className={className}
//   >
//     <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
//     <polyline points="22 4 12 14.01 9 11.01" />
//   </svg>
// );

import React, { useState } from "react";
import { motion , AnimatePresence} from "framer-motion";
import { ArrowRight, MessageCircle, X, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { BASE_URL } from "../../utils/BaseUrl";
import { useNavigate } from "react-router-dom";

interface HeroSectionProps {
  openQuote: () => void;
}
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const SHORT_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const currentYear = new Date().getFullYear();
export const HeroSection = ({ openQuote }: HeroSectionProps) => {
  // Add state declarations
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
   const [travelMonth, setTravelMonth] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarYear, setCalendarYear] = useState(currentYear);
  const navigate = useNavigate();
  // Success popup state
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
    
  //   // Basic validation
  //   if (!phone.trim()) {
  //     alert("Phone number is required");
  //     return;
  //   }

  //   setIsSubmitting(true);

  //   const formData = {
  //     name,
  //     email,
  //     phone,
  //     message,
  //   };

  //   try {
  //     const apiUrl = BASE_URL;
  //     const res = await fetch(`${apiUrl}/api/contact`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     const data = await res.json();

  //     if (res.ok) {
  //       // Show success popup instead of alert
  //       setShowSuccessPopup(true);
        
  //       // Reset form
  //       setName("");
  //       setEmail("");
  //       setNumber("");
  //       setMessage("");
        
  //       // Auto-hide popup after 5 seconds
  //       setTimeout(() => {
  //         setShowSuccessPopup(false);
  //       }, 5000);
  //       navigate("/thank?destination=gujarat")
  //     } else {
  //       alert(data.message || "Something went wrong");
  //     }
  //   } catch (error) {
  //     console.error("Submission error:", error);
  //     alert("Server Error. Please try again later.");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };
  
  const selectMonth = (index: number) => {
    setTravelMonth(`${MONTHS[index]} ${calendarYear}`);
    setShowCalendar(false);
  };

  const isSelected = (index: number) => travelMonth === `${MONTHS[index]} ${calendarYear}`;

  const isPast = (index: number) => {
    const now = new Date();
    return calendarYear < now.getFullYear() ||
      (calendarYear === now.getFullYear() && index < now.getMonth());
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) { alert("Phone number is required"); return; }
    if (!travelMonth)  { alert("Please select a travel month"); return; }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, travelMonth }),
      });
      const data = await res.json();
      if (res.ok) {
        setShowSuccessPopup(true);
        setName(""); setEmail(""); setPhone(""); setTravelMonth("");
        setTimeout(() => setShowSuccessPopup(false), 5000);
        navigate("/thank?destination=gujarat");
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch {
      alert("Server Error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section className="relative flex min-h-screen items-center pt-20">
      {/* Success Popup */}
      {showSuccessPopup && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-5 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2"
        >
          <div className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <CheckCircle size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white">Thank You!</h3>
                <p className="mt-1 text-sm text-white/90">
                  Your enquiry has been submitted successfully. Our team will contact you shortly.
                </p>
              </div>
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="flex-shrink-0 text-white/80 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Background Image - Gujarat Theme */}
      <img
        src="https://images.pexels.com/photos/11835216/pexels-photo-11835216.jpeg"
        alt="Gujarat Tour Package - Statue of Unity"
        className="absolute inset-0 h-full w-full object-cover"
      />
      
      {/* Dark Overlay for mobile - improves text readability */}
      <div className="absolute inset-0 bg-black/50 md:bg-black/30"></div>
      
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        {/* Left column content - Mobile responsive text colors */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-white md:text-white"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-black uppercase tracking-wider backdrop-blur-md sm:text-sm">
            Best of Gujarat | Cultural & Heritage Tours
          </div>
          
          <h1 className="max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
            Gujarat Tour Packages From India{" "}
            <span className="bg-gradient-to-r from-orange-300 to-yellow-400 bg-clip-text text-transparent">
              ARN Holidays
            </span>
          </h1>
          
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/90 sm:text-base md:text-lg">
            Explore vibrant Gujarat - Statue of Unity, White Rann of Kutch, Gir National Park, Somnath Temple & Dwarkadhish. Customized heritage & spiritual packages for families & groups.
          </p>
          
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#packages"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-black text-slate-950 shadow-xl transition hover:-translate-y-1 sm:px-8 sm:py-4"
            >
              View Packages
              <ArrowRight className="transition group-hover:translate-x-1" size={18} />
            </a>
            <button
              onClick={() => openQuote()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3A0243] to-[#6B0F7A] px-6 py-3 font-black text-white shadow-xl transition hover:-translate-y-1 sm:px-8 sm:py-4"
              style={{ boxShadow: "0 10px 25px -5px rgba(58, 2, 67, 0.4)" }}
            >
              <MessageCircle size={18} />
              Get Free Quote
            </button>
          </div>
          
          {/* Features Grid - Gujarat Themed */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              { name: "Heritage", emoji: "🏛️", detail: "Stepwells & Palaces" },
              { name: "Wildlife", emoji: "🦁", detail: "Gir National Park" },
              { name: "Spiritual", emoji: "🛕", detail: "Somnath & Dwarka" },
              { name: "Rann Utsav", emoji: "🏜️", detail: "White Desert Festival" }
            ].map((item) => (
              <motion.div
                key={item.name}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-white/20 bg-white/10 p-3 text-center backdrop-blur-md sm:p-4"
              >
                <div className="mb-1 text-2xl sm:mb-2 sm:text-3xl">{item.emoji}</div>
                <div className="text-xs font-bold sm:text-sm">{item.name}</div>
                <div className="mt-1 text-[10px] text-white/70 sm:mt-1 sm:text-xs">{item.detail}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Form Card - Mobile Responsive */}
        {/* <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl border border-white/30 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[2rem] sm:p-5 md:p-8"
        >
          <h2 className="text-xl font-black sm:text-2xl">Plan Your Gujarat Trip</h2>
          <p className="mt-2 text-xs text-slate-500 sm:text-sm">
            Get custom itinerary, best price and instant callback for Gujarat tour packages.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3"
            />

            <input
              type="tel"
              placeholder="Your Number *"
              required
              value={phone}
              onChange={(e) => setNumber(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3"
            />

            <textarea
              placeholder="Your Message (e.g., Preferred destinations, group size, duration)"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3 sm:rows-4"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-[#3A0243] to-[#6B0F7A] px-4 py-3 text-sm font-black text-white shadow-lg transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base"
              style={{ boxShadow: "0 10px 25px -5px rgba(58, 2, 67, 0.4)" }}
            >
              {isSubmitting ? "Submitting..." : "Get Free Gujarat Quote"}
            </button>
          </form>
        </motion.div> */}
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="rounded-2xl border border-white/30 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[2rem] sm:p-5 md:p-8">
          <h2 className="text-xl font-black sm:text-2xl">Plan Your Rajasthan Trip</h2>
          <p className="mt-2 text-xs text-slate-500 sm:text-sm">Get custom itinerary, best price and instant callback.</p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
            <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3" />

            <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3" />

            <input type="tel" placeholder="Your Number *" required value={phone} onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-orange-400 sm:rounded-2xl sm:px-4 sm:py-3" />

            {/* Month Picker */}
            <div className="relative">
              <button type="button" onClick={() => setShowCalendar((v) => !v)}
                className={`w-full flex items-center justify-between rounded-xl border px-3 py-2 text-sm text-left transition sm:rounded-2xl sm:px-4 sm:py-3
                  ${travelMonth ? "border-orange-400 bg-orange-50 text-slate-800" : "border-slate-200 bg-white text-slate-400"}
                  hover:border-orange-400`}>
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} className={travelMonth ? "text-orange-500" : "text-slate-400"} />
                  {travelMonth || "When are you planning to travel? *"}
                </span>
                <ChevronRight size={16} className={`transition-transform text-slate-400 ${showCalendar ? "rotate-90" : ""}`} />
              </button>

              <AnimatePresence>
                {showCalendar && (
                  <motion.div initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }} transition={{ duration: 0.2 }}
                    className="absolute left-0 right-0 z-50 mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:p-4">
                    {/* Year nav */}
                    <div className="mb-3 flex items-center justify-between">
                      <button type="button" onClick={() => setCalendarYear((y) => Math.max(y - 1, currentYear))}
                        disabled={calendarYear === currentYear}
                        className="rounded-full p-1.5 text-slate-400 hover:bg-orange-50 hover:text-orange-500 disabled:opacity-30">
                        <ChevronLeft size={16} />
                      </button>
                      <span className="text-sm font-bold text-slate-700">{calendarYear}</span>
                      <button type="button" onClick={() => setCalendarYear((y) => Math.min(y + 1, currentYear + 2))}
                        disabled={calendarYear === currentYear + 2}
                        className="rounded-full p-1.5 text-slate-400 hover:bg-orange-50 hover:text-orange-500 disabled:opacity-30">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                    {/* Month grid */}
                    <div className="grid grid-cols-4 gap-1.5">
                      {SHORT_MONTHS.map((m, i) => {
                        const past = isPast(i);
                        const selected = isSelected(i);
                        return (
                          <button key={m} type="button" disabled={past} onClick={() => selectMonth(i)}
                            className={`rounded-xl py-1.5 text-xs font-semibold transition
                              ${selected ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200"
                                : past ? "cursor-not-allowed text-slate-300"
                                : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"}`}>
                            {m}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button type="submit" disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-[#7E01D0] to-[#9900ff] px-4 py-3 text-sm font-black text-white shadow-lg shadow-orange-300/50 transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed sm:rounded-2xl sm:px-6 sm:py-4 sm:text-base">
              {isSubmitting ? "Submitting..." : "Get Free Gujrat Quote"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

// CheckCircle component
const CheckCircle = ({ size, className }: { size: number; className: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);