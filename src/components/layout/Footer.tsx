
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import logo from "../../assets/logo.png"; 
interface FooterProps {
  email: string;
  phone: string;
}

export const Footer = ({ email, phone }: FooterProps) => {
  return (
    <footer className="bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Company Info */}
          <div>
           <img src={logo} className="w-28" alt="" />
            
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              India's trusted Gujrat travel experts since 2018. We create unforgettable memories 
              for over 2,000 Indian families every year.
            </p>
            
            {/* <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">IATA Certified</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">Govt. Approved</span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">ISO 9001</span>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#packages" className="hover:text-orange-500 transition-colors">Gujrat Packages</a></li>
              <li><a href="#trip" className="hover:text-orange-500 transition-colors">Sample Itinerary</a></li>
              <li><a href="#reviews" className="hover:text-orange-500 transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-orange-500 transition-colors">FAQs</a></li>
              <li><a href="#why" className="hover:text-orange-500 transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Popular Packages */}
          {/* <div>
            <h3 className="mb-4 text-lg font-semibold">Popular Packages</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="/bali-honeymoon-package" className="hover:text-orange-500 transition-colors">Bali Honeymoon Package</a></li>
              <li><a href="/bali-family-tour" className="hover:text-orange-500 transition-colors">Bali Family Tour</a></li>
              <li><a href="/bali-group-package" className="hover:text-orange-500 transition-colors">Bali Group Package</a></li>
              <li><a href="/bali-luxury-villa" className="hover:text-orange-500 transition-colors">Bali Luxury Villa</a></li>
              <li><a href="/bali-budget-trip" className="hover:text-orange-500 transition-colors">Bali Budget Trip</a></li>
            </ul>
          </div> */}

          {/* Contact Us */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3 text-sm text-white/70">
              <a href={`tel:+91${phone}`} className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                <Phone size={16} /> +91 {phone}
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                <Mail size={16} /> {email}
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={16} /> New Delhi, India
              </div>
              {/* <a href="https://wa.me/+919999999999" className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors">
                <MessageCircle size={16} /> WhatsApp Us
              </a> */}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <div className="flex flex-col justify-between gap-4 text-center text-xs text-white/50 sm:flex-row sm:text-left">
            <p>© 2026 ARN Holidays. All Rights Reserved.</p>
            <div className="flex gap-4 justify-center sm:justify-end">
              <a href="https://arnholidays.com/privacy-policy/" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="https://arnholidays.com/terms-condition/" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="/cancellation-policy" className="hover:text-white transition-colors">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};