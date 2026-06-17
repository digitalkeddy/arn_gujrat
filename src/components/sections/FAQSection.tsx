// // import { motion } from "framer-motion";
// // import { FAQ } from "../../types";

// // interface FAQSectionProps {
// //   faqs: FAQ[];
// // }

// // export const FAQSection = ({ faqs }: FAQSectionProps) => {
// //   return (
// //     <section id="faqs" className="relative overflow-hidden bg-white py-16 sm:py-20">
// //       <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
// //       <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-yellow-200/50 blur-3xl" />

// //       <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
// //         <div className="mb-12 text-center">
// //           <p className="font-black uppercase tracking-[0.3em] text-orange-500">
// //             FAQs
// //           </p>
// //           <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-5xl">
// //             Frequently Asked Questions
// //           </h2>
// //           <p className="mx-auto mt-4 max-w-2xl text-slate-600">
// //             Everything you need to know before booking your Bali tour package.
// //           </p>
// //         </div>

// //         <div className="space-y-4">
// //           {faqs.map((faq, index) => (
// //             <motion.details
// //               key={faq.question}
// //               initial={{ opacity: 0, y: 25 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ delay: index * 0.05 }}
// //               className="group rounded-[1.5rem] border border-orange-100 bg-gradient-to-br from-white to-orange-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
// //             >
// //               <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-black text-slate-900 sm:text-lg">
// //                 {faq.question}

// //                 <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xl font-black text-white transition group-open:rotate-45">
// //                   +
// //                 </span>
// //               </summary>

// //               <p className="mt-4 border-t border-orange-100 pt-4 text-sm leading-7 text-slate-600 sm:text-base">
// //                 {faq.answer}
// //               </p>
// //             </motion.details>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };


// import { motion } from "framer-motion";
// import { useState } from "react";
// import { 
//   ChevronDown, 
//   HelpCircle, 
//   Phone, 
//   MessageCircle, 
//   Mail,
//   Shield,
//   Clock,
//   CreditCard,
//   MapPin,
//   Users,
//   Plane,
//   Hotel,
//   Coffee,
//   Car,
//   Sparkles
// } from "lucide-react";
// import { FAQ } from "../../types";

// interface FAQSectionProps {
//   faqs: FAQ[];
// }

// export const FAQSection = ({ faqs }: FAQSectionProps) => {
//   const [openIndex, setOpenIndex] = useState<number | null>(null);

//   const toggleFAQ = (index: number) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   // Helper function to get icon based on question content
//   const getQuestionIcon = (question: string) => {
//     const lowerQuestion = question.toLowerCase();
//     if (lowerQuestion.includes("price") || lowerQuestion.includes("cost") || lowerQuestion.includes("package")) 
//       return <CreditCard size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("hotel") || lowerQuestion.includes("stay") || lowerQuestion.includes("accommodation")) 
//       return <Hotel size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("flight") || lowerQuestion.includes("travel") || lowerQuestion.includes("reach")) 
//       return <Plane size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("food") || lowerQuestion.includes("meal") || lowerQuestion.includes("breakfast")) 
//       return <Coffee size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("transport") || lowerQuestion.includes("transfer") || lowerQuestion.includes("cab")) 
//       return <Car size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("cancel") || lowerQuestion.includes("refund") || lowerQuestion.includes("policy")) 
//       return <Shield size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("time") || lowerQuestion.includes("duration") || lowerQuestion.includes("days")) 
//       return <Clock size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("group") || lowerQuestion.includes("family") || lowerQuestion.includes("couple")) 
//       return <Users size={18} className="text-[#620E97]" />;
//     if (lowerQuestion.includes("place") || lowerQuestion.includes("destination") || lowerQuestion.includes("visit")) 
//       return <MapPin size={18} className="text-[#620E97]" />;
//     return <HelpCircle size={18} className="text-[#620E97]" />;
//   };

//   return (
//     <section id="faqs" className="relative overflow-hidden bg-gradient-to-br from-[#faf6f0] via-white to-[#f5efe7] py-16 sm:py-24">
//       {/* Background Decorative Elements */}
//       <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#620E97]/5 blur-3xl" />
//       <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 h-[500px] w-[500px] rounded-full bg-purple-100/30 blur-3xl" />
      
//       {/* Floating Sparkles */}
//       <div className="absolute top-20 right-10 opacity-30">
//         <Sparkles size={40} className="text-[#620E97]" />
//       </div>
//       <div className="absolute bottom-20 left-10 opacity-20">
//         <Sparkles size={30} className="text-purple-400" />
//       </div>

//       <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-12 text-center"
//         >
//           <div className="inline-flex items-center gap-2 rounded-full bg-[#620E97]/10 px-4 py-2 mb-4">
//             <HelpCircle size={16} className="text-[#620E97]" />
//             <span className="text-xs font-black uppercase tracking-wider text-[#620E97]">
//               Have Questions? We've Got Answers
//             </span>
//           </div>
//           <h2 className="text-3xl font-black text-slate-800 sm:text-5xl">
//             Frequently Asked <span className="bg-gradient-to-r from-[#620E97] to-purple-600 bg-clip-text text-transparent">Questions</span>
//           </h2>
//           <p className="mx-auto mt-4 max-w-2xl text-slate-500">
//             Everything you need to know before booking your Gujarat tour package with ARN Holidays
//           </p>
//         </motion.div>

//         {/* FAQ Accordion */}
//         <div className="space-y-4">
//           {faqs.map((faq, index) => (
//             <motion.div
//               key={faq.question}
//               initial={{ opacity: 0, y: 25 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.05 }}
//               className={`group rounded-2xl border transition-all duration-300 ${
//                 openIndex === index 
//                   ? 'border-[#620E97]/30 bg-gradient-to-br from-white to-purple-50 shadow-xl shadow-[#620E97]/10' 
//                   : 'border-purple-100 bg-white hover:border-[#620E97]/20 hover:shadow-lg'
//               }`}
//             >
//               <button
//                 onClick={() => toggleFAQ(index)}
//                 className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
//               >
//                 <div className="flex items-start gap-3 sm:gap-4">
//                   <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
//                     openIndex === index 
//                       ? 'bg-[#620E97] text-white' 
//                       : 'bg-purple-100 text-[#620E97] group-hover:bg-[#620E97]/10'
//                   }`}>
//                     {getQuestionIcon(faq.question)}
//                   </div>
//                   <span className={`text-base font-bold sm:text-lg ${
//                     openIndex === index ? 'text-[#620E97]' : 'text-slate-800'
//                   }`}>
//                     {faq.question}
//                   </span>
//                 </div>
//                 <motion.div
//                   animate={{ rotate: openIndex === index ? 180 : 0 }}
//                   transition={{ duration: 0.3 }}
//                   className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
//                     openIndex === index 
//                       ? 'bg-[#620E97] text-white' 
//                       : 'bg-purple-100 text-[#620E97] group-hover:bg-[#620E97] group-hover:text-white'
//                   }`}
//                 >
//                   <ChevronDown size={18} />
//                 </motion.div>
//               </button>

//               <motion.div
//                 initial={false}
//                 animate={{ 
//                   height: openIndex === index ? 'auto' : 0,
//                   opacity: openIndex === index ? 1 : 0
//                 }}
//                 transition={{ duration: 0.3 }}
//                 className="overflow-hidden"
//               >
//                 <div className="border-t border-purple-100 px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
//                   <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
//                     {faq.answer}
//                   </p>
//                 </div>
//               </motion.div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Still Have Questions CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mt-12 rounded-2xl bg-gradient-to-r from-[#620E97] to-purple-700 p-6 text-center shadow-xl"
//         >
//           <h3 className="text-xl font-black text-white sm:text-2xl">
//             Still Have Questions?
//           </h3>
//           <p className="mt-2 text-purple-200">
//             Our travel experts are here to help you plan the perfect Gujarat tour
//           </p>
//           <div className="mt-6 flex flex-wrap justify-center gap-3">
//             <a
//               href="tel:+918320796264"
//               className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-bold text-[#620E97] transition-all hover:scale-105 hover:shadow-lg"
//             >
//               <Phone size={18} />
//               Call Now
//             </a>
//             <a
//               href="https://wa.me/918320796264"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-2.5 font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
//             >
//               <MessageCircle size={18} />
//               WhatsApp
//             </a>
//             <a
//               href="mailto:info@arnholidays.com"
//               className="inline-flex items-center gap-2 rounded-full bg-purple-800/50 px-5 py-2.5 font-bold text-white transition-all hover:scale-105 hover:bg-purple-800"
//             >
//               <Mail size={18} />
//               Email Us
//             </a>
//           </div>
//         </motion.div>

//         {/* Trust Badges */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.3 }}
//           className="mt-12 flex flex-wrap justify-center gap-6 text-center"
//         >
//           <div className="flex items-center gap-2 text-sm text-slate-500">
//             <Shield size={16} className="text-[#620E97]" />
//             <span>100% Secure Booking</span>
//           </div>
//           <div className="flex items-center gap-2 text-sm text-slate-500">
//             <Clock size={16} className="text-[#620E97]" />
//             <span>24/7 Customer Support</span>
//           </div>
//           <div className="flex items-center gap-2 text-sm text-slate-500">
//             <CreditCard size={16} className="text-[#620E97]" />
//             <span>No Hidden Charges</span>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

import { motion } from "framer-motion";
import { useState } from "react";
import { 
  ChevronDown, 
  HelpCircle, 
  Phone, 
  MessageCircle, 
  Mail,
  Shield,
  Clock,
  CreditCard,
  MapPin,
  Users,
  Plane,
  Hotel,
  Coffee,
  Car,
  Sparkles,
  Train,
  Camera,
  Calendar,
  IndianRupee,
  Ticket,
  Bus,
  Umbrella,
  Building2
} from "lucide-react";
import { FAQ } from "../../types";

interface FAQSectionProps {
  faqs: FAQ[];
}

export const FAQSection = ({ faqs }: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Helper function to get icon based on question content
  const getQuestionIcon = (question: string) => {
    const lowerQuestion = question.toLowerCase();
    if (lowerQuestion.includes("price") || lowerQuestion.includes("cost") || lowerQuestion.includes("package") || lowerQuestion.includes("charges")) 
      return <IndianRupee size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("hotel") || lowerQuestion.includes("stay") || lowerQuestion.includes("accommodation") || lowerQuestion.includes("property")) 
      return <Hotel size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("flight") || lowerQuestion.includes("airport") || lowerQuestion.includes("reach") || lowerQuestion.includes("connectivity")) 
      return <Plane size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("train") || lowerQuestion.includes("railway")) 
      return <Train size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("food") || lowerQuestion.includes("meal") || lowerQuestion.includes("breakfast") || lowerQuestion.includes("lunch") || lowerQuestion.includes("dinner")) 
      return <Coffee size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("transport") || lowerQuestion.includes("transfer") || lowerQuestion.includes("cab") || lowerQuestion.includes("vehicle") || lowerQuestion.includes("drive")) 
      return <Car size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("cancel") || lowerQuestion.includes("refund") || lowerQuestion.includes("policy") || lowerQuestion.includes("modification")) 
      return <Shield size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("time") || lowerQuestion.includes("duration") || lowerQuestion.includes("days") || lowerQuestion.includes("nights") || lowerQuestion.includes("itinerary")) 
      return <Clock size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("group") || lowerQuestion.includes("family") || lowerQuestion.includes("couple") || lowerQuestion.includes("solo")) 
      return <Users size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("place") || lowerQuestion.includes("destination") || lowerQuestion.includes("visit") || lowerQuestion.includes("attraction") || lowerQuestion.includes("sightseeing")) 
      return <Camera size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("best time") || lowerQuestion.includes("season") || lowerQuestion.includes("weather") || lowerQuestion.includes("climate")) 
      return <Umbrella size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("include") || lowerQuestion.includes("covered") || lowerQuestion.includes("provide")) 
      return <Ticket size={18} className="text-[#620E97]" />;
    if (lowerQuestion.includes("dwarka") || lowerQuestion.includes("somnath") || lowerQuestion.includes("gir") || lowerQuestion.includes("diu") || lowerQuestion.includes("kutch")) 
      return <Building2 size={18} className="text-[#620E97]" />;
    return <HelpCircle size={18} className="text-[#620E97]" />;
  };

  // Gujarat specific FAQs
  const gujaratFaqs: FAQ[] = [
    {
      question: "What are the best months to visit Gujarat?",
      answer: "The best time to visit Gujarat is from October to March when the weather is pleasant and ideal for sightseeing. The Rann Utsav in Kutch is held from November to February, making it the perfect time to experience the white desert. Summer months (April-June) can be hot, especially in regions like Kutch and Saurashtra."
    },
    {
      question: "How can I reach Dwarka and Somnath?",
      answer: "Dwarka and Somnath are well-connected by road, rail, and air. The nearest airport is Jamnagar (137 km from Dwarka) or Porbandar (95 km). Both cities have railway stations with direct trains from Ahmedabad, Mumbai, and Delhi. Regular state transport and private buses also operate from major Gujarat cities."
    },
    {
      question: "What is included in your Gujarat tour packages?",
      answer: "Our Gujarat tour packages include comfortable hotel accommodations (3-star and premium properties), daily breakfast and meals as per plan, all transfers in private AC vehicles, sightseeing tours as per itinerary, professional driver, and 24/7 customer support. Some packages also include safari bookings, Rann Utsav tent stays, and temple darshan arrangements."
    },
    {
      question: "Do I need to book Gir National Park safari in advance?",
      answer: "Yes, Gir National Park jeep safaris require advance booking as entry permits are limited. We recommend booking at least 30-45 days in advance, especially during peak season (November to March). Our packages include safari booking assistance to ensure you get the best time slots for wildlife viewing."
    },
    {
      question: "What are the must-visit places in Saurashtra region?",
      answer: "The Saurashtra region offers diverse attractions including Dwarkadhish Temple, Somnath Jyotirlinga, Gir National Park (Asiatic Lions), Porbandar (birthplace of Mahatma Gandhi), Diu beaches and Portuguese fort, Junagadh's Uparkot Fort, Jamnagar's pearl fisheries, and the vibrant city of Rajkot. Each destination offers unique cultural and spiritual experiences."
    },
    {
      question: "Are your Gujarat packages customizable?",
      answer: "Absolutely! All our Gujarat tour packages are 100% customizable. You can modify the duration, add or remove destinations, upgrade hotels, include additional sightseeing, or create a completely personalized itinerary based on your preferences, budget, and travel style. Contact our travel experts for a custom quote."
    },
    {
      question: "What type of accommodations are provided?",
      answer: "We provide accommodations ranging from budget-friendly 3-star hotels to premium 5-star properties and heritage resorts. For Rann Utsav, we offer AC Premium Executive tents with all modern amenities. All properties are carefully selected based on location, cleanliness, service quality, and guest reviews to ensure a comfortable stay."
    },
    {
      question: "What is the cancellation and refund policy?",
      answer: "Our cancellation policy is customer-friendly: Free cancellation up to 30 days before departure, 25% charges between 15-30 days, 50% between 7-14 days, and 100% within 7 days of departure. For Rann Utsav packages, cancellation policy may vary as per government guidelines. We recommend purchasing travel insurance for complete protection."
    },
    {
      question: "Is vegetarian food easily available in Gujarat?",
      answer: "Gujarat is predominantly vegetarian and offers some of the best vegetarian cuisine in India. From authentic Gujarati thali to street food like dhokla, khandvi, and fafda, you'll find delicious vegetarian options everywhere. Most hotels serve pure vegetarian meals, and restaurants cater to all dietary preferences."
    },
    {
      question: "What should I pack for a Gujarat tour?",
      answer: "Pack light cotton clothes for summer, light woolens for winter (October-February), comfortable walking shoes for temple visits, sunglasses, sunscreen, hat, and a camera. For Gir safari, wear earthy colors (avoid bright colors). For Rann Utsav, carry warm clothing as desert evenings can get very cold. Don't forget power banks and essential medications."
    }
  ];

  return (
    <section id="faqs" className="relative overflow-hidden bg-gradient-to-br from-[#faf6f0] via-white to-[#f5efe7] py-16 sm:py-24">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#620E97]/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 h-[500px] w-[500px] rounded-full bg-purple-100/30 blur-3xl" />
      
      {/* Floating Sparkles */}
      <div className="absolute top-20 right-10 opacity-30">
        <Sparkles size={40} className="text-[#620E97]" />
      </div>
      <div className="absolute bottom-20 left-10 opacity-20">
        <Sparkles size={30} className="text-purple-400" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#620E97]/10 px-4 py-2 mb-4">
            <HelpCircle size={16} className="text-[#620E97]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#620E97]">
              Have Questions? We've Got Answers
            </span>
          </div>
          <h2 className="text-3xl font-black text-slate-800 sm:text-5xl">
            Frequently Asked <span className="bg-gradient-to-r from-[#620E97] to-purple-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Everything you need to know before booking your Gujarat tour package with ARN Holidays
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {gujaratFaqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`group rounded-2xl border transition-all duration-300 ${
                openIndex === index 
                  ? 'border-[#620E97]/30 bg-gradient-to-br from-white to-purple-50 shadow-xl shadow-[#620E97]/10' 
                  : 'border-purple-100 bg-white hover:border-[#620E97]/20 hover:shadow-lg'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left sm:p-6"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                    openIndex === index 
                      ? 'bg-[#620E97] text-white' 
                      : 'bg-purple-100 text-[#620E97] group-hover:bg-[#620E97] group-hover:text-white'
                  }`}>
                    {getQuestionIcon(faq.question)}
                  </div>
                  <span className={`text-base font-bold sm:text-lg ${
                    openIndex === index ? 'text-[#620E97]' : 'text-slate-800'
                  }`}>
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                    openIndex === index 
                      ? 'bg-[#620E97] text-white' 
                      : 'bg-purple-100 text-[#620E97] group-hover:bg-[#620E97] group-hover:text-white'
                  }`}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{ 
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="border-t border-purple-100 px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl bg-gradient-to-r from-[#620E97] to-purple-700 p-6 text-center shadow-xl"
        >
          <h3 className="text-xl font-black text-white sm:text-2xl">
            Still Have Questions?
          </h3>
          <p className="mt-2 text-purple-200">
            Our travel experts are here to help you plan the perfect Gujarat tour
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+918320796264"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-bold text-[#620E97] transition-all hover:scale-105 hover:shadow-lg"
            >
              <Phone size={18} />
              Call Now
            </a>
            <a
              href="https://wa.me/918320796264"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-2.5 font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a
              href="mailto:info@arnholidays.com"
              className="inline-flex items-center gap-2 rounded-full bg-purple-800/50 px-5 py-2.5 font-bold text-white transition-all hover:scale-105 hover:bg-purple-800"
            >
              <Mail size={18} />
              Email Us
            </a>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-center"
        >
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Shield size={16} className="text-[#620E97]" />
            <span>100% Secure Booking</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock size={16} className="text-[#620E97]" />
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CreditCard size={16} className="text-[#620E97]" />
            <span>No Hidden Charges</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar size={16} className="text-[#620E97]" />
            <span>Flexible Booking</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};