

// import { motion, AnimatePresence } from "framer-motion";
// import { X, CheckCircle } from "lucide-react";
// import { useState } from "react";
// import { BASE_URL } from "../../utils/BaseUrl";
// import { useNavigate } from "react-router-dom";
// interface QuoteModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   BASE_URL: string;
// }

// export const QuoteModal = ({
//   isOpen,
//   onClose,
// }: QuoteModalProps) => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setNumber] = useState("");
//   const [message, setMessage] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);
//   const navigate = useNavigate();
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
        
//         // Auto-hide popup after 3 seconds and close modal
//         setTimeout(() => {
//           setShowSuccessPopup(false);
//           onClose(); // Close modal after popup disappears
//         }, 3000);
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
//     <>
//       {/* Success Popup */}
//       <AnimatePresence>
//         {showSuccessPopup && (
//           <motion.div
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -50 }}
//             className="fixed top-5 left-1/2 z-[200] w-[90%] max-w-md -translate-x-1/2"
//           >
//             <div className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 p-4 shadow-2xl">
//               <div className="flex items-start gap-3">
//                 <div className="flex-shrink-0">
//                   <CheckCircle size={24} className="text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <h3 className="font-bold text-white">Thank You!</h3>
//                   <p className="mt-1 text-sm text-white/90">
//                     Your enquiry has been submitted successfully. Our team will contact you shortly.
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => {
//                     setShowSuccessPopup(false);
//                     onClose();
//                   }}
//                   className="flex-shrink-0 text-white/80 hover:text-white"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Quote Modal */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               initial={{ opacity: 0, y: 35 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               className="relative rounded-[2rem] border border-white/30 bg-white/95 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
//             >
//               <button
//                 onClick={onClose}
//                 className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-orange-100 hover:text-orange-600"
//               >
//                 <X size={22} />
//               </button>

//               <div className="pr-10">
//                 <h2 className="text-2xl font-black">Plan Your Bali Trip</h2>
//                 <p className="mt-2 text-sm text-slate-500">
//                   Get custom itinerary, best price and instant callback.
//                 </p>
//               </div>

//               <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//                 <input
//                   type="text"
//                   placeholder="Your Name"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400"
//                 />

//                 <input
//                   type="email"
//                   placeholder="Your Email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400"
//                 />

//                 <input
//                   type="tel"
//                   placeholder="Your Number *"
//                   required
//                   value={phone}
//                   onChange={(e) => setNumber(e.target.value)}
//                   className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400"
//                 />

//                 <textarea
//                   placeholder="Your Message"
//                   rows={4}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400"
//                 />

//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="w-full rounded-2xl bg-gradient-to-r from-[#7A01CA] to-[#9b05ff] px-6 py-4 font-black text-white shadow-lg shadow-orange-300/50 transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isSubmitting ? "Submitting..." : "Get Free Bali Quote"}
//                 </button>
//               </form>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };



import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { BASE_URL } from "../../utils/BaseUrl";
import { useNavigate } from "react-router-dom";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  BASE_URL: string;
}

const MONTHS = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr",
  "May", "Jun", "Jul", "Aug",
  "Sep", "Oct", "Nov", "Dec",
];

const currentYear = new Date().getFullYear();
const YEARS = [currentYear, currentYear + 1, currentYear + 2];

export const QuoteModal = ({ isOpen, onClose }: QuoteModalProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelMonth, setTravelMonth] = useState("");   // e.g. "June 2025"
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarYear, setCalendarYear] = useState(currentYear);

  const navigate = useNavigate();

  /* ── helpers ── */
  const selectMonth = (monthIndex: number) => {
    setTravelMonth(`${MONTHS[monthIndex]} ${calendarYear}`);
    setShowCalendar(false);
  };

  const isSelected = (monthIndex: number) =>
    travelMonth === `${MONTHS[monthIndex]} ${calendarYear}`;

  const isPast = (monthIndex: number) => {
    const now = new Date();
    return (
      calendarYear < now.getFullYear() ||
      (calendarYear === now.getFullYear() && monthIndex < now.getMonth())
    );
  };

  /* ── submit ── */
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

        setTimeout(() => {
          setShowSuccessPopup(false);
          onClose();
        }, 3000);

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
    <>
      {/* ── Success Popup ── */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-5 left-1/2 z-[200] w-[90%] max-w-md -translate-x-1/2"
          >
            <div className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 p-4 shadow-2xl">
              <div className="flex items-start gap-3">
                <CheckCircle size={24} className="flex-shrink-0 text-white" />
                <div className="flex-1">
                  <h3 className="font-bold text-white">Thank You!</h3>
                  <p className="mt-1 text-sm text-white/90">
                    Your enquiry has been submitted successfully. Our team will contact you shortly.
                  </p>
                </div>
                <button onClick={() => { setShowSuccessPopup(false); onClose(); }}
                  className="flex-shrink-0 text-white/80 hover:text-white">
                  <X size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Quote Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) { setShowCalendar(false); } }}
          >
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-md rounded-[2rem] border border-white/30 bg-white/95 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
            >
              <button onClick={onClose}
                className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-orange-100 hover:text-orange-600">
                <X size={22} />
              </button>

              <div className="pr-10">
                <h2 className="text-2xl font-black">Plan Your Gujrat Trip</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Get custom itinerary, best price and instant callback.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input type="text" placeholder="Your Name" value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400" />

                <input type="email" placeholder="Your Email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400" />

                <input type="tel" placeholder="Your Number *" required value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-orange-400" />

                {/* ── Month Picker ── */}
                <div className="relative">
                  {/* Trigger button */}
                  <button
                    type="button"
                    onClick={() => setShowCalendar((v) => !v)}
                    className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition
                      ${travelMonth
                        ? "border-orange-400 bg-orange-50 text-slate-800"
                        : "border-slate-200 bg-white text-slate-400"}
                      hover:border-orange-400`}
                  >
                    <span className="flex items-center gap-2">
                      <CalendarDays size={18} className={travelMonth ? "text-orange-500" : "text-slate-400"} />
                      {travelMonth || "When are you planning to travel? *"}
                    </span>
                    <ChevronRight
                      size={18}
                      className={`transition-transform text-slate-400 ${showCalendar ? "rotate-90" : ""}`}
                    />
                  </button>

                  {/* Calendar Dropdown */}
                  <AnimatePresence>
                    {showCalendar && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 right-0 z-50 mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
                      >
                        {/* Year selector */}
                        <div className="mb-3 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setCalendarYear((y) => Math.max(y - 1, currentYear))}
                            disabled={calendarYear === currentYear}
                            className="rounded-full p-1.5 text-slate-400 hover:bg-orange-50 hover:text-orange-500 disabled:opacity-30"
                          >
                            <ChevronLeft size={18} />
                          </button>

                          <span className="text-sm font-bold text-slate-700">{calendarYear}</span>

                          <button
                            type="button"
                            onClick={() => setCalendarYear((y) => Math.min(y + 1, currentYear + 2))}
                            disabled={calendarYear === currentYear + 2}
                            className="rounded-full p-1.5 text-slate-400 hover:bg-orange-50 hover:text-orange-500 disabled:opacity-30"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </div>

                        {/* Month grid */}
                        <div className="grid grid-cols-4 gap-2">
                          {SHORT_MONTHS.map((shortName, index) => {
                            const past = isPast(index);
                            const selected = isSelected(index);
                            return (
                              <button
                                key={shortName}
                                type="button"
                                disabled={past}
                                onClick={() => selectMonth(index)}
                                className={`rounded-xl py-2 text-sm font-semibold transition
                                  ${selected
                                    ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200"
                                    : past
                                    ? "cursor-not-allowed text-slate-300"
                                    : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                                  }`}
                              >
                                {shortName}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button type="submit" disabled={isSubmitting}
                  className="w-full rounded-2xl bg-gradient-to-r from-[#7E01D0] to-[#9900ff] px-6 py-4 font-black text-white shadow-lg shadow-orange-300/50 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50">
                  {isSubmitting ? "Submitting..." : "Get Free Gujrat Quote"}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};