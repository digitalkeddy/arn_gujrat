// import React from 'react';
// import { CheckCircle, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
// import { Link } from 'react-router-dom';

// export default function ThankYouPage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      

//       {/* Main Content */}
//       <main className="max-w-4xl mx-auto px-6 py-16">
//         {/* Success Icon & Heading */}
//         <div className="text-center mb-12">
//           <div className="inline-flex mb-6">
//             <CheckCircle className="w-20 h-20 text-green-500" strokeWidth={1.5} />
//           </div>
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">
//             Thank You!
//           </h1>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             Your booking request has been received successfully. We're excited to help you plan an unforgettable holiday experience.
//           </p>
//         </div>

//         {/* Confirmation Details */}
//         <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-8 shadow-sm">
//           <h2 className="text-lg font-semibold text-gray-900 mb-6">
//             What happens next?
//           </h2>
          
//           <div className="space-y-6">
//             <div className="flex gap-4">
//               <div className="flex-shrink-0">
//                 <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100">
//                   <span className="text-blue-600 font-semibold">1</span>
//                 </div>
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900 mb-1">
//                   Confirmation Email
//                 </h3>
//                 <p className="text-gray-600">
//                   We'll send a detailed confirmation email to your inbox within the next 24 hours with your booking reference and itinerary details.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-4">
//               <div className="flex-shrink-0">
//                 <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100">
//                   <span className="text-blue-600 font-semibold">2</span>
//                 </div>
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900 mb-1">
//                   Personal Consultation
//                 </h3>
//                 <p className="text-gray-600">
//                   Our travel specialists will contact you to discuss your preferences, customize your package, and answer any questions.
//                 </p>
//               </div>
//             </div>

//             <div className="flex gap-4">
//               <div className="flex-shrink-0">
//                 <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100">
//                   <span className="text-blue-600 font-semibold">3</span>
//                 </div>
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900 mb-1">
//                   Finalize & Enjoy
//                 </h3>
//                 <p className="text-gray-600">
//                   Once everything is confirmed, you'll receive your final itinerary, travel documents, and all the details you need for a smooth journey.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Quick Stats */}
//         <div className="grid grid-cols-3 gap-6 mb-12">
//           <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center shadow-md">
//             <div className="text-3xl font-bold mb-2">500+</div>
//             <p className="text-blue-100 text-sm">Happy Travelers</p>
//           </div>
          
//           <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white text-center shadow-md">
//             <div className="text-3xl font-bold mb-2">50+</div>
//             <p className="text-emerald-100 text-sm">Destinations</p>
//           </div>
          
//           <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white text-center shadow-md">
//             <div className="text-3xl font-bold mb-2">24/7</div>
//             <p className="text-purple-100 text-sm">Support Available</p>
//           </div>
//         </div>

//         {/* Contact Section */}
       
//         {/* CTA Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
         
//           <Link to="/">
//             <button className="bg-white hover:bg-gray-50 text-blue-600 font-semibold py-3 px-8 rounded-lg border-2 border-blue-600 transition-colors">
//            Go Back
//           </button>
//           </Link>
          
//         </div>
//       </main>


     
//     </div>
//   );
// }

import React from 'react';
import { CheckCircle, MapPin, Phone, Mail, ArrowRight, Sparkles, Clock, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50/30 py-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      <main className="relative max-w-2xl mx-auto">
        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden">
          {/* Success Header */}
          <div className="text-center pt-12 pb-8 px-6">
            <div className="inline-flex mb-5 relative">
              <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20"></div>
              <div className="relative bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-3 shadow-lg">
                <CheckCircle className="w-12 h-12 text-white" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
              Thank You!
            </h1>
            <p className="text-gray-600 text-base sm:text-lg max-w-md mx-auto">
              Your booking request is confirmed. We'll be in touch within 24 hours.
            </p>
          </div>

          {/* Steps Section - Compact Timeline */}
          <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-8">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider text-center mb-6">
              Your Journey Ahead
            </h2>
            <div className="space-y-4">
              {[
                { step: "1", title: "Confirmation Email", desc: "Booking reference & itinerary", icon: Mail, color: "blue" },
                { step: "2", title: "Personal Call", desc: "Customize your package", icon: Phone, color: "purple" },
                { step: "3", title: "Final Details", desc: "Travel documents & tips", icon: Sparkles, color: "emerald" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 group">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-${item.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon className={`w-4 h-4 text-${item.color}-600`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between flex-wrap gap-1">
                      <span className="font-semibold text-gray-800 text-sm">{item.title}</span>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Step {item.step}</span>
                    </div>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-400 transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Stats Grid - Compact & Modern */}
          <div className="grid grid-cols-3 divide-x divide-gray-100 border-y border-gray-100">
            <div className="py-5 text-center hover:bg-gray-50 transition-colors">
              <div className="flex justify-center mb-1">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-xl font-bold text-gray-800">500+</div>
              <p className="text-xs text-gray-500">Travelers</p>
            </div>
            <div className="py-5 text-center hover:bg-gray-50 transition-colors">
              <div className="flex justify-center mb-1">
                <Globe className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-xl font-bold text-gray-800">50+</div>
              <p className="text-xs text-gray-500">Destinations</p>
            </div>
            <div className="py-5 text-center hover:bg-gray-50 transition-colors">
              <div className="flex justify-center mb-1">
                <Clock className="w-5 h-5 text-purple-500" />
              </div>
              <div className="text-xl font-bold text-gray-800">24/7</div>
              <p className="text-xs text-gray-500">Support</p>
            </div>
          </div>

          {/* Contact Bar - Minimal */}
         

          {/* Action Buttons */}
          <div className="px-6 py-6 bg-white flex flex-col sm:flex-row gap-3">
            <Link to="/" className="flex-1">
              <button className="w-full bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white font-medium py-2.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg text-sm">
                ← Back to Home
              </button>
            </Link>
           
          </div>
        </div>

        {/* Footer Note */}
       
      </main>
    </div>
  );
}