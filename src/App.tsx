/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MapPin, Instagram, Facebook, Mail, Check,
  ChevronRight, ArrowDown, Calendar, Star, 
  Scissors, Sparkles, Heart, Clock
} from 'lucide-react';
import { TransformationSlider } from './components/ui/transformation-slider';
import { TestimonialsColumn } from './components/ui/testimonials-columns-1';
import { cn } from './lib/utils';

// --- Data ---

const services = [
  { 
    id: 'hair', 
    title: 'Hair Styling', 
    icon: <Scissors className="w-5 h-5" />,
    items: [
      { name: 'Signature Haircut', price: '₹1200+', duration: '60 min' },
      { name: 'Balayage & Color', price: '₹4500+', duration: '180 min' },
      { name: 'Keratin Treatment', price: '₹6000+', duration: '150 min' },
      { name: 'Blow Dry & Styling', price: '₹800+', duration: '45 min' },
    ]
  },
  { 
    id: 'skin', 
    title: 'Skin Care', 
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      { name: 'Hydra Facial', price: '₹3500+', duration: '75 min' },
      { name: 'Dermal Peeling', price: '₹2500+', duration: '45 min' },
      { name: 'Brightening Clean-up', price: '₹1500+', duration: '40 min' },
      { name: 'Anti-Aging Therapy', price: '₹5000+', duration: '90 min' },
    ]
  },
  { 
    id: 'bridal', 
    title: 'Bridal & Makeup', 
    icon: <Heart className="w-5 h-5" />,
    items: [
      { name: 'Bridal Makeover', price: '₹15000+', duration: '240 min' },
      { name: 'Party Makeup', price: '₹3500+', duration: '90 min' },
      { name: 'Engagement Grooming', price: '₹8000+', duration: '180 min' },
      { name: 'Draping Services', price: '₹500+', duration: '20 min' },
    ]
  }
];

const testimonials = [
  {
    text: "The best salon experience in Thiruvalla. The staff is professional and the atmosphere is so relaxing.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    name: "Anjali Nair",
    role: "Regular Client",
  },
  {
    text: "Loved my balayage! They really understood what I wanted and executed it perfectly.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
    name: "Riya Mathew",
    role: "Fashion Blogger",
  },
  {
    text: "Highly recommend their Hydra Facial. My skin has never looked better.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
    name: "Sneha George",
    role: "Software Engineer",
  },
  {
    text: "Professional grooming atits finest. Pastels is my go-to for hair and beard styling.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    name: "Rahul Joseph",
    role: "Business Consultant",
  },
  {
    text: "Exceptional service! The bridal package was worth every penny. Felt like a queen.",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656ec?q=80&w=150&auto=format&fit=crop",
    name: "Priya Varma",
    role: "Happy Bride",
  },
  {
    text: "A true sanctuary. I come here every month for some self-care. Best head massage ever!",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    name: "Meera Krishnan",
    role: "Artist",
  },
];

const transformations = [
  {
    category: 'Hair',
    before: 'https://images.unsplash.com/photo-1598300188704-508ce496294a?q=80&w=1200&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1200&auto=format&fit=crop',
    title: 'Precision Color Sculpting',
    description: 'A bespoke balayage treatment designed to add depth and natural radiance, finished with a signature botanical hydration seal.'
  },
  {
    category: 'Skin',
    before: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc206e?q=80&w=1200&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1a21?q=80&w=1200&auto=format&fit=crop',
    title: 'Hydra-Revive Facial',
    description: 'From dull, tired skin to an illuminated, porcelain glow. Our multi-step ritual deep cleanses and infuses pure botanical serums.'
  },
  {
    category: 'Bridal',
    before: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1595152434304-803ca371c8e9?q=80&w=1200&auto=format&fit=crop',
    title: 'The Royal Bridal Glow',
    description: 'Elevating natural features with high-definition artistry. A transformation that lasts through every cherished ceremony moment.'
  }
];

// --- Components ---

const BookingForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#FAF9F6] text-dark rounded-[2.5rem] p-10 md:p-14 border border-white/10 shadow-2xl flex flex-col items-center justify-center text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
          <Check className="w-10 h-10" />
        </div>
        <h4 className="text-2xl font-serif italic text-primary mb-4">Request Received</h4>
        <p className="text-muted leading-relaxed">
          Thank you for reaching out. Our concierge team will contact you shortly to confirm your session.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="mt-8 text-xs font-bold uppercase tracking-widest text-primary hover:opacity-70 transition-opacity"
        >
          Book Another Session
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] text-dark rounded-[2.5rem] p-10 md:p-14 border border-white/10 shadow-2xl">
      <h4 className="text-2xl font-serif italic text-primary mb-10">Request an Appointment</h4>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="group">
          <label className="text-[10px] uppercase tracking-widest text-muted mb-3 block font-bold">Client Name</label>
          <input required type="text" className="w-full bg-transparent border-b border-border py-4 focus:border-primary transition-colors outline-none font-medium" placeholder="Ex. Briana Patton" />
        </div>
        <div className="group relative">
          <label className="text-[10px] uppercase tracking-widest text-muted mb-3 block font-bold">Service Category</label>
          <select required className="w-full bg-transparent border-b border-border py-4 focus:border-primary transition-colors outline-none appearance-none font-medium">
            {services.map(category => (
              <optgroup key={category.id} label={category.title} className="bg-white">
                {category.items.map(item => (
                  <option key={item.name} value={item.name} className="bg-white">
                    {item.name} ({item.price})
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronRight className="absolute bottom-4 right-0 w-4 h-4 text-muted rotate-90" />
        </div>
        <button 
          disabled={loading}
          type="submit"
          className="w-full bg-primary text-white py-5 rounded-full text-sm font-medium hover:bg-primary/95 transition-all mt-10 shadow-lg shadow-primary/10 flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : 'Book Assignment'}
        </button>
      </form>
    </div>
  );
};

// --- Seasonal Offer Configuration (Editable by User) ---
const currentSeasonOffer = {
  id: 'summer-refresh',
  title: 'Summer Glow Ritual',
  subtitle: 'Limited Time Seasonal Escape',
  description: 'Cool down this summer with our signature botanical hydrating treatments. Perfect for restoring moisture and radiance after sun exposure.',
  benefits: [
    'Complimentary Scalp Detox (15 min)',
    '20% Off Natural Balayage Services',
    'Refreshing Herbal Welcome Drink',
    'Post-treatment Home Care Sample Kit'
  ],
  validUntil: 'Valid until June 30, 2026',
  ctaText: 'Claim Your Offer',
  imageUrl: 'https://images.unsplash.com/photo-1590439471364-192aa70c7953?q=80&w=800&auto=format&fit=crop'
};

const SeasonalOffers = () => {
  return (
    <section id="offers" className="py-24 px-4 md:px-10 max-w-7xl mx-auto overflow-hidden">
      <div className="bg-accent rounded-[3rem] border border-secondary p-8 md:p-16 relative">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none hidden lg:block">
          <Sparkles className="w-64 h-64 text-primary" />
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block px-3 py-1 bg-white border border-secondary rounded-full text-[10px] uppercase tracking-widest text-primary font-bold mb-6">
              Seasonal Spotlight
            </div>
            <h3 className="text-4xl md:text-6xl font-serif italic text-dark mb-6 leading-tight">
              {currentSeasonOffer.title}
            </h3>
            <p className="text-lg text-muted mb-8 leading-relaxed max-w-lg">
              {currentSeasonOffer.description}
            </p>
            
            <div className="space-y-4 mb-10">
              {currentSeasonOffer.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-dark/80 group">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-full text-sm font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3">
                <Calendar className="w-4 h-4" /> {currentSeasonOffer.ctaText}
              </button>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted" />
                <span className="text-[10px] uppercase tracking-widest text-muted font-bold">
                  {currentSeasonOffer.validUntil}
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative border border-white"
            >
              <img 
                src={currentSeasonOffer.imageUrl} 
                alt="Seasonal Beauty Offer" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                 <div className="text-white">
                   <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-80 mb-1">{currentSeasonOffer.subtitle}</p>
                   <h4 className="text-xl font-serif italic">Refresh & Renew</h4>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('Hair');

  return (
    <section id="portfolio" className="py-24 max-w-7xl mx-auto px-4 md:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <h3 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4 italic">Portfolio</h3>
          <p className="opacity-60 max-w-md">Witness the transformations at Pastels. Reveal the "After" state by sliding the handle.</p>
        </div>
        
        <div className="flex flex-wrap gap-4 bg-accent p-2 rounded-full border border-secondary shadow-sm">
          {transformations.map((t) => (
            <button
              key={t.category}
              onClick={() => setActiveCategory(t.category)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                activeCategory === t.category 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-muted hover:text-primary"
              )}
            >
              {t.category}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {transformations.map((t) => (
            t.category === activeCategory && (
              <motion.div
                key={t.category}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <TransformationSlider 
                  before={t.before}
                  after={t.after}
                  title={t.title}
                  description={t.description}
                />
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-20 flex justify-center">
        <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b-2 border-dark pb-2 group">
          Follow on Instagram <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </section>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Offers', href: '#offers' },
    { name: 'Portfolio', href: '#portfolio' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-4 md:px-10 flex items-center justify-between",
      scrolled ? "bg-background/80 backdrop-blur-md py-4 border-b border-border shadow-sm" : "bg-transparent"
    )}>
      {/* Desktop Links Left */}
      <div className="hidden md:flex items-center gap-8 flex-1">
        {navLinks.slice(0, 3).map(link => (
          <a key={link.name} href={link.href} className="text-xs font-bold uppercase tracking-[0.2em] hover:text-primary transition-colors text-dark/70">
            {link.name}
          </a>
        ))}
      </div>

      {/* Logo */}
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
             <span className="font-serif italic text-lg leading-none">P</span>
           </div>
           <h1 className="font-serif text-xl italic tracking-wide text-primary">Pastels Studio</h1>
        </div>
      </div>

      {/* Desktop Links Right */}
      <div className="hidden md:flex items-center justify-end gap-8 flex-1">
        {navLinks.slice(3).map(link => (
          <a key={link.name} href={link.href} className="text-xs font-bold uppercase tracking-[0.2em] hover:text-primary transition-colors text-dark/70">
            {link.name}
          </a>
        ))}
        <button className="bg-primary text-white px-6 py-2.5 rounded-full text-xs font-medium hover:bg-primary/90 transition-all">
          Book Appointment
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-serif tracking-widest uppercase"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-dark text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest">
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <div className="min-h-screen text-dark selection:bg-secondary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background/50" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="z-10 text-center max-w-5xl px-4"
        >
          <div className="inline-block px-4 py-1.5 bg-accent border border-secondary rounded-full text-[10px] uppercase tracking-[0.3em] text-muted mb-8 font-bold">
            Curated Care Since 2018
          </div>
          <h2 className="text-6xl md:text-8xl font-serif italic tracking-tight leading-[1.1] mb-10 text-dark">
            Pastels Style Studio
          </h2>
          <p className="max-w-xl mx-auto text-muted text-lg mb-12 leading-relaxed">
            Experience boutique luxury with our cloud-integrated booking system. <br className="hidden md:block"/> 
            Where natural beauty meets curated expertise.
          </p>
          
          <div className="relative mt-12 group">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="relative aspect-[16/9] w-full max-w-[800px] mx-auto rounded-[2rem] overflow-hidden shadow-xl border border-border"
            >
              <img 
                src="https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1200&auto=format&fit=crop" 
                alt="Pastels Style Studio Hair Care" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-opacity">View Services</span>
          <div className="flex flex-col -gap-1">
            <ArrowDown className="w-4 h-4 opacity-30 animate-bounce" />
            <ArrowDown className="w-4 h-4 opacity-20 -mt-2 animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
        </motion.div>
      </section>

      <SeasonalOffers />

      {/* About Section */}
      <section id="about" className="py-32 px-4 md:px-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-border shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop" 
                alt="Luxury Salon Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent rounded-full border border-secondary flex flex-col items-center justify-center p-8 text-center shadow-lg">
              <span className="text-primary font-serif italic text-2xl">Essence</span>
              <p className="text-[10px] uppercase tracking-widest text-muted mt-2 font-bold">Of Beauty</p>
            </div>
          </div>
          <div>
            <h3 className="font-serif text-5xl italic text-dark mb-8 leading-tight">A Curated Sanctuary for the Modern Soul</h3>
            <p className="text-lg text-muted leading-relaxed mb-10">
              At Pastels Studio, we believe that beauty is an organic ritual. 
              Our botanical-inspired approach combines traditional expertise with modern science. 
              From scalps detox to sculpting color designs, we curate every session to reflect your unique essence.
            </p>
            <div className="grid grid-cols-2 gap-12">
              <div className="border-l-2 border-primary pl-6">
                <h4 className="text-4xl font-serif italic text-dark mb-1">5k+</h4>
                <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Happy Clients</p>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <h4 className="text-4xl font-serif italic text-dark mb-1">12</h4>
                <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Artist Stylists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-[#F0EEE6]/50">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="text-center mb-24">
            <div className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">Our Botanical Menu</div>
            <h3 className="text-5xl md:text-6xl font-serif italic text-dark mb-4">Artistry & Expertise</h3>
            <p className="text-muted italic max-w-lg mx-auto">Transparent pricing, professional cloud-integrated booking.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            {services.map((category) => (
              <div key={category.id} className="flex flex-col">
                <div className="flex items-center gap-4 mb-10 pb-4 border-b border-border">
                  <div className="text-primary">
                    {category.icon}
                  </div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-muted">{category.title}</h4>
                </div>
                <div className="space-y-8">
                  {category.items.map((item) => (
                    <div key={item.name} className="flex justify-between items-end border-b border-dashed border-secondary pb-1 group cursor-default">
                      <div className="flex-1">
                        <p className="font-medium text-dark group-hover:text-primary transition-colors">{item.name}</p>
                        <p className="text-[10px] uppercase tracking-widest text-muted flex items-center gap-2 mt-1">
                          {item.duration}
                        </p>
                      </div>
                      <span className="font-serif italic text-lg text-primary">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <button className="bg-primary text-white px-12 py-5 rounded-full text-sm font-medium hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center gap-3 mx-auto">
              <Calendar className="w-5 h-5" /> Reserve Your Session
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background py-24 relative overflow-hidden">
        <div className="container z-10 mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center max-w-[600px] mx-auto mb-16"
          >
            <div className="flex justify-center mb-6">
              <div className="border border-dark/20 py-1.5 px-6 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold">Client Trust</div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-center uppercase">
              Stories of Style
            </h2>
            <p className="text-center mt-5 opacity-60 font-serif italic text-lg">
              "Beauty begins the moment you decide to be yourself."
            </p>
          </motion.div>

          <div className="flex justify-center gap-6 mt-10 mask-fade max-h-[740px] overflow-hidden">
            <TestimonialsColumn testimonials={testimonials.slice(0, 2)} duration={15} />
            <TestimonialsColumn testimonials={testimonials.slice(2, 4)} className="hidden md:block" duration={19} />
            <TestimonialsColumn testimonials={testimonials.slice(4, 6)} className="hidden lg:block" duration={17} />
          </div>
        </div>
      </section>

      <Portfolio />

      {/* Booking & Contact */}
      <section className="bg-dark text-background py-32 px-4 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-32">
          <div>
            <h3 className="text-5xl md:text-7xl font-serif italic tracking-tight leading-tight mb-16 text-white">
              Cultivating Confidence <br /> Daily.
            </h3>
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="w-12 h-12 bg-zinc-700 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest opacity-40 mb-3 font-bold">Our Studio</h5>
                  <p className="text-xl font-serif text-white/80 italic leading-relaxed">Deepa Nagar, Near Municipal Park,<br /> Thiruvalla, Kerala 689101</p>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="w-12 h-12 bg-zinc-700 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest opacity-40 mb-3 font-bold">Direct Line</h5>
                  <a href="tel:+919876543210" className="text-2xl font-serif text-white italic hover:text-secondary transition-colors">+1 (555) 012-3456</a>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="w-12 h-12 bg-zinc-700 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest opacity-40 mb-3 font-bold">Email Us</h5>
                  <a href="mailto:hello@pastelsstudio.com" className="text-2xl font-serif text-white italic hover:text-secondary transition-colors">hello@pastelsstudio.com</a>
                </div>
              </div>
            </div>
          </div>

          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border text-center bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white">
                <span className="font-serif italic text-xs leading-none">P</span>
              </div>
              <span className="font-serif text-xl italic tracking-wide text-primary">Pastels Studio</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-6 mb-10">
            <a href="#" className="w-10 h-10 border border-border rounded-full flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all duration-300 group">
              <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-10 h-10 border border-border rounded-full flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all duration-300 group">
              <Facebook className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-[0.2em] text-muted font-bold mb-10">
            <span>24/7 Booking Available</span>
            <span className="opacity-20">|</span>
            <span>Cloud Integrated</span>
            <span className="opacity-20">|</span>
            <span>Botanical Ingredients</span>
          </div>

          <p className="text-[10px] uppercase tracking-[0.2em] text-muted opacity-60">
            © 2026 Pastels Style Studio. <br className="md:hidden"/> All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

