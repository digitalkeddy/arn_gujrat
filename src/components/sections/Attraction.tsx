import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { 
  MapPin, 
  Clock, 
  Star, 
  Shield, 
  Sun, 
  Mountain, 
  Building2, 
  Waves, 
  Trees, 
  Church,
  Landmark,
  Camera,
  ChevronRight,
  Phone,
  MessageCircle
} from "lucide-react";

interface Attraction {
  id: number;
  title: string;
  location: string;
  description: string;
  image: string;
  tags: string[];
  duration?: string;
  bestTime?: string;
  icon?: React.ReactNode;
}

const attractions: Attraction[] = [
  {
    id: 1,
    title: "Dwarkadhish Temple",
    location: "Dwarka",
    description: "One of the 4 sacred Char Dham pilgrimage sites, this 2,500-year-old temple dedicated to Lord Krishna features intricate carvings and a 78-meter-high flag. The temple's pyramid-shaped spire and five-story structure showcase exquisite ancient architecture.",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/dwarkadish-temple-01-attr-hero?qlt=82&ts=1726734784547",
    tags: ["Spiritual", "Heritage", "Ancient Temple"],
    duration: "2-3 hours",
    bestTime: "Morning (6 AM - 12 PM)",
    icon: <Landmark size={24} />
  },
  {
    id: 2,
    title: "Somnath Temple",
    location: "Somnath",
    description: "The first among the 12 Jyotirlingas of Lord Shiva, the Somnath Temple stands proudly at the shores of Arabian Sea. Rebuilt in the Chalukyan style, it features intricate carvings and a stunning 150-foot shikhara. The light and sound show narrates its glorious history.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpB1CDZb3H0rip5CfdEoJihFHjPW8BRNbD9g&s",
    tags: ["Jyotirlinga", "Seaside Temple", "Spiritual"],
    duration: "3-4 hours",
    bestTime: "Evening for Aarti (7 PM)",
    icon: <Building2 size={24} />
  },
  {
    id: 3,
    title: "Gir National Park",
    location: "Sasan Gir",
    description: "The only place in the world to see the majestic Asiatic Lions in their natural habitat. Spread over 1,412 sq km, the sanctuary also houses leopards, crocodiles, and over 300 species of birds. Jeep safaris offer thrilling wildlife encounters.",
    image: "https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?w=1400&q=90",
    tags: ["Wildlife", "Safari", "Asiatic Lion"],
    duration: "3-4 hours (Safari)",
    bestTime: "October to June (Morning/Evening Safari)",
    icon: <Trees size={24} />
  },
  {
    id: 4,
    title: "Shivrajpur Beach",
    location: "Dwarka",
    description: "Gujarat's first Blue Flag certified beach, Shivrajpur offers pristine white sands and crystal-clear waters. Perfect for swimming, water sports, and sunset views. The beach features eco-friendly amenities and is family-friendly with shallow waters.",
    image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?w=1400&q=90",
    tags: ["Beach", "Blue Flag", "Water Sports"],
    duration: "2-4 hours",
    bestTime: "Sunset (4 PM - 7 PM)",
    icon: <Waves size={24} />
  },
  {
    id: 5,
    title: "Diu Fort",
    location: "Diu",
    description: "A magnificent Portuguese fort built in 1535, Diu Fort stands as a testament to colonial architecture. Explore its massive ramparts, underground tunnels, and ancient cannons. The fort offers breathtaking views of the Arabian Sea and sunset.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Diu_Fortress%2C_overlook%2C_Nov._2005.jpg/330px-Diu_Fortress%2C_overlook%2C_Nov._2005.jpg",
    tags: ["Historical", "Portuguese", "Fort"],
    duration: "2-3 hours",
    bestTime: "Late afternoon for sunset",
    icon: <Church size={24} />
  },
  {
    id: 6,
    title: "Nageshwar Jyotirlinga",
    location: "Dwarka",
    description: "One of the 12 sacred Jyotirlingas of Lord Shiva, this temple houses a 25-meter tall statue of Lord Shiva. Located between Dwarka and Bet Dwarka, the temple holds immense spiritual significance and attracts devotees from across the world.",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgR6zio0rRS3qtBZLNXA-5SY-PWBhyTZoH7Q675CGU6fIrKlXnHs7FW66mfRXmsxGSjUrQxtBQQTrQSBsSeWgZURXFxkqAt9-ycvTJzfxq9uAiJlEqsr1yHDYhTM529MMQQmbukg9c990m4d8JNWFgW_nPpFGtNhptOJwvW0ipeeLe363TWzVHYUOcYTpM/s4608/Jyotirlingas%20of%20Gujarat.JPG",
    tags: ["Jyotirlinga", "Spiritual", "Shiva Temple"],
    duration: "1-2 hours",
    bestTime: "Morning for peaceful darshan",
    icon: <Sun size={24} />
  },
  {
    id: 7,
    title: "Rann of Kutch",
    location: "Kutch",
    description: "The world's largest salt desert transforms into a magical white landscape during winter. The Rann Utsav celebrates Gujarati culture with folk music, dance, and crafts. Full moon nights create an unforgettable mirror-like effect on the salt crust.",
    image: "https://assets.cntraveller.in/photos/66bf3aa7785e0be89362d46f/master/w_1600%2Cc_limit/RBBCJM.jpeg",
    tags: ["Desert", "Cultural", "Festival"],
    duration: "Full day",
    bestTime: "November to February (Full Moon)",
    icon: <Mountain size={24} />
  },
  {
    id: 8,
    title: "Akshardham Temple",
    location: "Gandhinagar",
    description: "A architectural marvel made of pink sandstone and white marble, Akshardham Temple showcases 10,000+ statues and intricate carvings. The Sahajanand Water Show and cultural exhibition are must-experience attractions.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKE5sFGmUmZu5OMpZ4FhwZcLbn0GdzbZS2Hw&s",
    tags: ["Temple", "Architecture", "Light Show"],
    duration: "3-4 hours",
    bestTime: "Evening for water show (7:30 PM)",
    icon: <Building2 size={24} />
  }
];

const AttractionCard = ({ attraction, index }: { attraction: Attraction; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mb-16 last:mb-0"
    >
      <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}>
        {/* Image Section */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="lg:w-1/2 w-full group relative overflow-hidden rounded-3xl shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#3A0243]/40 to-purple-600/20 z-10 rounded-3xl" />
          <img
            src={attraction.image}
            alt={attraction.title}
            className="w-full h-[350px] lg:h-[450px] object-cover transition duration-700 group-hover:scale-110 rounded-3xl"
          />
          
          {/* Location Badge */}
          <div className="absolute top-5 left-5 z-20 flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-md px-4 py-2">
            <MapPin size={16} className="text-orange-400" />
            <span className="text-sm font-bold text-white">{attraction.location}</span>
          </div>

          {/* Tags Floating */}
          <div className="absolute bottom-5 left-5 z-20 flex flex-wrap gap-2">
            {attraction.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold text-[#3A0243]">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div 
          whileHover={{ x: isEven ? 5 : -5 }}
          className="lg:w-1/2 w-full space-y-4 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-[#3A0243] to-purple-600 p-2 text-white shadow-lg">
              {attraction.icon}
            </div>
            <h3 className="text-3xl lg:text-4xl font-black text-slate-800">
              {attraction.title}
            </h3>
          </div>

          <p className="text-slate-600 leading-relaxed text-base lg:text-lg">
            {attraction.description}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            {attraction.duration && (
              <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2">
                <Clock size={18} className="text-amber-600" />
                <div>
                  <p className="text-xs text-amber-600 font-bold">Duration</p>
                  <p className="text-sm font-bold text-slate-700">{attraction.duration}</p>
                </div>
              </div>
            )}
            {attraction.bestTime && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2">
                <Star size={18} className="text-emerald-600" />
                <div>
                  <p className="text-xs text-emerald-600 font-bold">Best Time</p>
                  <p className="text-sm font-bold text-slate-700">{attraction.bestTime}</p>
                </div>
              </div>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(`https://wa.me/918320796264?text=Hi%2C%20I'm%20interested%20in%20visiting%20${encodeURIComponent(attraction.title)}%20in%20${encodeURIComponent(attraction.location)}.%20Please%20share%20more%20details.`, '_blank')}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3A0243] to-purple-600 px-6 py-3 font-bold text-white transition-all hover:shadow-xl hover:shadow-purple-500/30"
          >
            Plan Your Visit
            <ChevronRight size={18} />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const AttractionsSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-16 sm:py-24">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-[#3A0243]/5 to-purple-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 h-[500px] w-[500px] rounded-full bg-gradient-to-l from-orange-100/30 to-amber-100/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3A0243]/10 to-purple-100 px-4 py-2 mb-4">
            <Camera size={18} className="text-[#3A0243]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#3A0243]">
              Explore Gujarat's Finest
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-800">
            Top <span className="bg-gradient-to-r from-[#3A0243] to-purple-600 bg-clip-text text-transparent">Sightseeing</span> Places
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500 text-lg">
            Discover the spiritual, historical, and natural wonders of Gujarat - from ancient temples to pristine beaches and wildlife sanctuaries
          </p>
        </motion.div>

        {/* Attractions List */}
        <div className="space-y-16">
          {attractions.map((attraction, index) => (
            <AttractionCard key={attraction.id} attraction={attraction} index={index} />
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-[#3A0243] to-purple-800 p-8 text-center shadow-2xl"
        >
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Planning a Gujarat Tour?
          </h3>
          <p className="mt-2 text-purple-200">
            Get customized itineraries including all these amazing destinations at the best prices
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+918320796264"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#3A0243] transition hover:scale-105 hover:shadow-xl"
            >
              <Phone size={18} />
              Call Now
            </a>
            <a
              href="https://wa.me/918320796264"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-3 font-bold text-white transition hover:scale-105 hover:shadow-xl"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};