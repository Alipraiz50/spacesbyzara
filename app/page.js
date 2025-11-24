"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Menu, X, Instagram, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

/* --- DATA & ASSETS --- */
const SLIDES = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop",
    title: "Curated Elegance",
    subtitle: "We craft environments that inspire."
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1920&auto=format&fit=crop",
    title: "Modern Luxury",
    subtitle: "Sophistication in every detail."
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1920&auto=format&fit=crop",
    title: "Bespoke Living",
    subtitle: "Tailored to your lifestyle."
  }
];

const PORTFOLIO = [
  
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
   "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop",
];

/* --- ANIMATION VARIANTS --- */
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

/* --- COMPONENTS --- */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm border-b border-gray-100' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-serif font-bold tracking-widest ${scrolled ? 'text-charcoal' : 'text-white'}`}>
          SPACES BY ZARA<span className="text-gold">.</span>
        </a>
        
        <div className={`hidden md:flex gap-8 text-xs font-bold uppercase tracking-[0.2em] ${scrolled ? 'text-charcoal' : 'text-white'}`}>
          {['Studio', 'Services', 'Process', 'Work', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-gold transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden ${scrolled ? 'text-charcoal' : 'text-white'}`}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {['Studio', 'Services', 'Process', 'Work', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-2xl font-serif text-charcoal">
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BookingForm = () => {
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "Consultation" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await addDoc(collection(db, "bookings"), { ...formData, createdAt: new Date() });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  if (status === "success") return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-stone p-8 rounded-xl text-center">
      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gold shadow-sm">
        <Check size={32} />
      </div>
      <h3 className="text-xl font-serif font-bold text-charcoal">Inquiry Received</h3>
      <p className="text-gray-500 mt-2 text-sm">Thank you, {formData.name}. We will be in touch shortly.</p>
      <button onClick={() => setStatus("idle")} className="mt-6 text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-gold hover:border-gold transition-colors">
        Send Another
      </button>
    </motion.div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 md:p-10 rounded-2xl shadow-2xl shadow-gray-200/50 border border-gray-100">
      <h3 className="text-2xl font-serif font-bold mb-2">Book a Consultation</h3>
      <p className="text-gray-500 text-sm mb-6">Fill in the details below and our team will get back to you.</p>
      
      <div className="space-y-4">
        <input required placeholder="Full Name" className="w-full p-4 bg-stone rounded-lg text-sm border-none focus:ring-1 focus:ring-gold outline-none transition-all" onChange={e=>setFormData({...formData, name:e.target.value})} />
        <input required type="email" placeholder="Email Address" className="w-full p-4 bg-stone rounded-lg text-sm border-none focus:ring-1 focus:ring-gold outline-none transition-all" onChange={e=>setFormData({...formData, email:e.target.value})} />
        <input required type="tel" placeholder="Phone Number" className="w-full p-4 bg-stone rounded-lg text-sm border-none focus:ring-1 focus:ring-gold outline-none transition-all" onChange={e=>setFormData({...formData, phone:e.target.value})} />
        <select className="w-full p-4 bg-stone rounded-lg text-sm border-none focus:ring-1 focus:ring-gold outline-none transition-all appearance-none" onChange={e=>setFormData({...formData, service:e.target.value})}>
          <option>Consultation</option>
          <option>Procurement</option>
          <option>Execution</option>
        </select>
      </div>

      <button disabled={status === "loading"} className="w-full py-4 bg-charcoal text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-gold transition-colors duration-300">
        {status === "loading" ? "Processing..." : "Submit Request"}
      </button>
    </form>
  );
};

/* --- MAIN PAGE LAYOUT --- */
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play Slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* 1. HERO SECTION (SLIDESHOW) */}
      <section className="relative h-screen w-full overflow-hidden bg-charcoal">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60 z-10" />
            <img src={SLIDES[currentSlide].url} alt="Luxury Interior" className="w-full h-full object-cover" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6">
          <motion.div
            key={currentSlide + "txt"}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <p className="text-gold font-bold tracking-[0.3em] uppercase mb-6 text-xs md:text-sm">Spaces by Zara</p>
            <h1 className="text-5xl md:text-8xl font-serif font-medium text-white mb-6 leading-tight">
              {SLIDES[currentSlide].title}
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-light max-w-lg mx-auto mb-10">
              {SLIDES[currentSlide].subtitle}
            </p>
            <a href="#contact" className="inline-block px-10 py-4 border border-white/30 bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-charcoal transition-all duration-300">
              Start Project
            </a>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-4 z-20">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-[2px] transition-all duration-300 ${index === currentSlide ? 'w-12 bg-white' : 'w-6 bg-white/40'}`}
            />
          ))}
        </div>
      </section>

      {/* 2. PHILOSOPHY / ABOUT */}
      <section id="studio" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="w-full md:w-1/2"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-12 bg-gold"></span>
              <span className="text-gold text-xs font-bold uppercase tracking-widest">The Studio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8 text-charcoal">
              We design spaces that <br/> <span className="italic text-gray-400">tell your story.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded on the belief that interior design is an art form of living, Spaces by Zara blends aesthetics with functionality. We do not just fill rooms; we curate experiences.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From the initial sketch to the final placement of art, our approach is holistic, ensuring that every texture, light fixture, and furniture piece serves a purpose.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 border-t border-gray-100 pt-8">
              <div>
                <h4 className="text-3xl font-serif text-charcoal">50+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Projects</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-charcoal">5+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Years</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-charcoal">100%</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">Quality</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="w-full md:w-1/2 relative h-[600px]"
          >
            <div className="absolute top-0 right-0 w-[90%] h-full bg-gray-200 overflow-hidden">
               <img src="https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-10 left-0 w-1/2 bg-white p-8 shadow-2xl">
               <p className="font-serif italic text-lg text-gray-800">Simplicity is the ultimate sophistication.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section id="services" className="py-24 bg-stone px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">Our Expertise</h2>
            <p className="text-gray-500 max-w-md mx-auto">Comprehensive design solutions tailored to residential and commercial needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Consultation", 
                desc: "We analyze your space and lifestyle to create a cohesive design concept tailored to you.",
                icon: "01"
              },
              { 
                title: "Procurement", 
                desc: "Access to exclusive furniture, fabrics, and decor from our global network of artisans.",
                icon: "02"
              },
              { 
                title: "Execution", 
                desc: "End-to-end project management. We handle contractors, installation, and styling.",
                icon: "03"
              }
            ].map((s, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="text-gold font-serif text-4xl mb-6 opacity-50 group-hover:opacity-100 transition-opacity">{s.icon}</div>
                <h3 className="text-2xl font-serif mb-4 text-charcoal">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm mb-6">{s.desc}</p>
                <div className="w-8 h-[1px] bg-gray-200 group-hover:w-full group-hover:bg-gold transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESS (TIMELINE) */}
      <section id="process" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
                <span className="text-gold text-xs font-bold uppercase tracking-widest">How We Work</span>
                <h2 className="text-4xl font-serif mt-4 mb-6">The Journey to <br/> Your Dream Space</h2>
                <p className="text-gray-500 text-sm leading-relaxed">We believe transparency is key. Here is what you can expect when you partner with Spaces by Zara.</p>
                <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-gold hover:border-gold transition-all">
                    Start Your Journey <ArrowRight size={14} />
                </a>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { step: "Discovery", txt: "Initial meeting to understand your vision, budget, and timeline." },
                    { step: "Concept", txt: "Moodboards, 3D layouts, and material selection for your approval." },
                    { step: "Sourcing", txt: "Ordering and tracking all furniture, fixtures, and equipment." },
                    { step: "Installation", txt: "Final assembly, styling, and the big reveal of your new space." }
                ].map((item, idx) => (
                    <div key={idx} className="border-l border-gray-200 pl-6 py-2">
                        <span className="text-xs font-bold text-gold uppercase tracking-widest mb-2 block">Step 0{idx+1}</span>
                        <h4 className="text-xl font-serif mb-2">{item.step}</h4>
                        <p className="text-gray-500 text-sm">{item.txt}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. PORTFOLIO (MASONRY-STYLE) */}
      <section id="work" className="py-24 bg-black text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-serif">Selected Works</h2>
            <a href="#" className="text-gold text-xs uppercase tracking-widest hover:text-white transition-colors">View All Projects</a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-auto lg:h-[600px]">
             {/* Large Item */}
             <div className="lg:col-span-2 lg:row-span-2 relative group overflow-hidden cursor-pointer">
                <img src={PORTFOLIO[0]} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-gold text-xs uppercase tracking-widest mb-1">Residential</p>
                    <h3 className="text-2xl font-serif">The Ikoyi Penthouse</h3>
                </div>
             </div>
             
             {/* Smaller Items */}
             {PORTFOLIO.slice(1).map((src, i) => (
                <div key={i} className="relative group overflow-hidden cursor-pointer bg-gray-900">
                   <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                      <ArrowUpRight className="text-white w-8 h-8" />
                   </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 bg-stone">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-8">
                <div>
                    <span className="text-gold text-xs font-bold uppercase tracking-widest">Get In Touch</span>
                    <h2 className="text-5xl font-serif mt-4 mb-6 text-charcoal">Let us create something <br/> extraordinary.</h2>
                    <p className="text-gray-600">Based in Lagos, we work with clients globally to bring refined interior concepts to life.</p>
                </div>

                <div className="space-y-6 pt-8 border-t border-gray-200">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-charcoal mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-sm uppercase tracking-wide">Studio</h4>
                            <p className="text-gray-500">12 Victoria Island, Lagos, Nigeria</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="text-charcoal mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-sm uppercase tracking-wide">Email</h4>
                            <p className="text-gray-500">hello@spacesbyzara.com</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="text-charcoal mt-1" size={20} />
                        <div>
                            <h4 className="font-bold text-sm uppercase tracking-wide">Phone</h4>
                            <p className="text-gray-500">+234 (800) SPACES ZARA</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <a href="#" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all"><Instagram size={18} /></a>
                    <a href="#" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold hover:text-white transition-all"><Linkedin size={18} /></a>
                </div>
            </div>

            {/* Booking Form */}
            <BookingForm />
            
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal text-white py-16 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-serif font-bold tracking-widest mb-2">SPACES BY ZARA<span className="text-gold">.</span></h2>
                <p className="text-gray-500 text-xs">Interior Design</p>
            </div>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </div>
            <p className="text-gray-600 text-xs">&copy; 2024 Spaces by Zara.</p>
        </div>
      </footer>
    </main>
  );
}