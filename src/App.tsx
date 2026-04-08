import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Youtube, 
  Instagram, 
  Twitter, 
  Menu, 
  X, 
  Moon, 
  Sun, 
  Play, 
  ChevronRight, 
  MapPin, 
  Camera, 
  Home, 
  Cpu, 
  ArrowRight,
  Mail,
  Send,
  ExternalLink
} from 'lucide-react';

// --- Mock Data ---

const FEATURED_VLOGS = [
  {
    id: 1,
    title: "A Day in My Village",
    description: "Experience the peace and beauty of rural life through my lens.",
    thumbnail: "Media/1 .jpeg",
    category: "Village Life",
    duration: "12:45"
  },
  {
    id: 2,
    title: "Khatu Shyam || बाबा खाटू श्याम , राजस्थान ||",
    description: "Our journey to the highest peaks and the stories we found.",
    thumbnail: "Media/2.jpeg",
    category: "Travel",
    duration: "18:20"
  },
  {
    id: 3,
    title: "चौरागढ मंदिर पचमढ़ी | Pachmarhi Chouragarh |",
    description: "The travel I use to edit my vlogs and stay productive.",
    thumbnail: "Media/3.jpeg",
    category: "Travel",
    duration: "10:15"
  }
];

const CATEGORIES = [
  { name: "Travel", icon: <MapPin className="w-6 h-6" />, count: 10 },
  { name: "Daily Life", icon: <Home className="w-6 h-6" />, count: 25 },
  { name: "Village Life", icon: <Camera className="w-6 h-6" />, count: 5 },
  { name: "Tech", icon: <Cpu className="w-6 h-6" />, count: 3 }
];

const TESTIMONIALS = [
  { id: 1, name: "Rahul S.", comment: "Your village vlogs are so nostalgic. Keep it up!", avatar: "https://i.pravatar.cc/150?u=rahul" },
  { id: 2, name: "Priya M.", comment: "The cinematography in your travel videos is top-notch.", avatar: "https://i.pravatar.cc/150?u=priya" },
  { id: 3, name: "Amit K.", comment: "Love the tech reviews. Very honest and helpful.", avatar: "https://i.pravatar.cc/150?u=amit" }
];

const GALLERY_IMAGES = [
  "Media/card01.jpeg",
  "Media/card02.jpeg",
  "Media/card03.jpeg",
  "Media/card04.jpeg",
  "Media/card05.jpeg",
  "Media/card06.jpeg"
];

// --- Components ---

const Navbar = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-display tracking-tighter"
        >
          <span className={isDark ? 'text-white' : 'text-gray-900'}>AYUSH</span>
          <span className="text-brand-primary">VLOGS</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'About', 'Vlogs', 'Gallery', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-medium hover:text-brand-primary transition-colors ${isDark ? 'text-gray-300' : 'text-white/45'}`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${isDark ? 'bg-white/10 text-yellow-400 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={toggleTheme} className={isDark ? 'text-white' : 'text-gray-900'}>
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className={isDark ? 'text-white' : 'text-gray-900'}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden glass overflow-hidden ${isDark ? 'bg-black/90' : 'bg-white/90'}`}
          >
            <div className="flex flex-col p-6 space-y-4">
              {['Home', 'About', 'Vlogs', 'Gallery', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}
                >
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

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="Media/home.jpg" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
            Welcome to <span className="text-brand-primary">AYUSH Vlogs</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Daily Life, Travel & Village Stories. Experience the world through my lens.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-primary hover:bg-brand-secondary text-white px-8 py-4 rounded-full font-bold text-lg flex items-center mx-auto transition-all shadow-xl shadow-brand-primary/20"
          >
            Watch Latest Vlog <Play className="ml-2 w-5 h-5 fill-current" />
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white opacity-50"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

const About = ({ isDark }: { isDark: boolean }) => {
  return (
    <section id="about" className={`py-24 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-64 h-64 md:w-96 md:h-96 relative"
          >
            <div className="absolute inset-0 bg-brand-primary rounded-full blur-3xl opacity-20 animate-pulse" />
            <img 
              src="Media/ayush.jpeg" 
              alt="Ayush" 
              className="w-full h-full object-cover rounded-full border-8 border-white shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Hey, I'm <span className="text-brand-primary">Ayush</span>
            </h2>
            <p className={`text-lg mb-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              I'm a passionate vlogger from a small village, dedicated to sharing the raw beauty of rural life, 
              the excitement of my travels, and the tech that powers my journey. My goal is to bring a piece 
              of my world to yours, one story at a time.
            </p>
            <div className="flex justify-center md:justify-start space-x-6">
              {[
                { icon: <Youtube />, link: "https://www.youtube.com/@Vlogwithayush0", color: "hover:text-red-500" },
                { icon: <Instagram />, link: "https://www.instagram.com/ayushvlog.in?igsh=bzg3NXFxN2ZxYmgy", color: "hover:text-pink-500" },
                { icon: <Twitter />, link: "https://x.com/ayush_ahirwal", color: "hover:text-blue-400" }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.link}
                  whileHover={{ y: -5 }}
                  className={`p-3 rounded-full glass transition-all ${isDark ? 'text-white' : 'text-gray-900'} ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Vlogs = ({ isDark }: { isDark: boolean }) => {
  return (
    <section id="vlogs" className={`py-24 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Featured Vlogs</h2>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Handpicked stories you shouldn't miss.</p>
          </div>
          <button className="hidden md:flex items-center text-brand-primary font-bold hover:underline">
            View All <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_VLOGS.map((vlog) => (
            <motion.div 
              key={vlog.id}
              whileHover={{ y: -10 }}
              className={`rounded-3xl overflow-hidden group ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={vlog.thumbnail} 
                  alt={vlog.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {vlog.duration}
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Play className="text-white w-12 h-12" />
                </div>
              </div>
              <div className="p-6">
                <span className="text-brand-primary text-xs font-bold uppercase tracking-widest mb-2 block">
                  {vlog.category}
                </span>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{vlog.title}</h3>
                <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{vlog.description}</p>
                <button className={`w-full py-3 rounded-xl font-bold transition-all ${isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}>
                  Watch Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Categories = ({ isDark }: { isDark: boolean }) => {
  return (
    <section className={`py-24 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6 text-center">
        <h2 className={`text-4xl font-bold mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>Explore by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`p-8 rounded-3xl flex flex-col items-center transition-all ${isDark ? 'bg-black/50 hover:bg-black' : 'bg-white hover:shadow-xl'}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-4">
                {cat.icon}
              </div>
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{cat.name}</h3>
              <p className="text-gray-500 text-sm">{cat.count} Vlogs</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VideoSection = ({ isDark }: { isDark: boolean }) => {
  return (
    <section className={`py-24 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative group">
          <div className="aspect-video bg-gray-800 flex items-center justify-center">
            {/* Placeholder for YouTube Embed */}
            <div className="text-center p-10">
              <Youtube className="w-20 h-20 text-red-600 mx-auto mb-4" />
              <p className="text-white text-xl font-medium">Latest YouTube Upload</p>
              <p className="text-gray-400 mt-2">Click to watch on YouTube</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-2">Exploring the Hidden Waterfalls</h3>
                <p className="text-gray-300">Join me on an adventure to the most remote falls in the region.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({ isDark }: { isDark: boolean }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={`py-24 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6 text-center">
        <h2 className={`text-4xl font-bold mb-16 ${isDark ? 'text-white' : 'text-gray-900'}`}>What Viewers Say</h2>
        <div className="max-w-2xl mx-auto relative h-64">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className={`p-10 rounded-3xl shadow-xl ${isDark ? 'bg-black' : 'bg-white'}`}
            >
              <p className={`text-xl italic mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                "{TESTIMONIALS[active].comment}"
              </p>
              <div className="flex items-center justify-center">
                <img src={TESTIMONIALS[active].avatar} alt="" className="w-12 h-12 rounded-full mr-4" />
                <div className="text-left">
                  <h4 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{TESTIMONIALS[active].name}</h4>
                  <p className="text-gray-500 text-sm">Subscriber</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center mt-8 space-x-2">
            {TESTIMONIALS.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all ${active === i ? 'bg-brand-primary w-8' : 'bg-gray-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = ({ isDark }: { isDark: boolean }) => {
  return (
    <section id="gallery" className={`py-24 ${isDark ? 'bg-black' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <h2 className={`text-4xl font-bold mb-16 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>Moments Captured</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ isDark }: { isDark: boolean }) => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('sent'), 2000);
  };

  return (
    <section id="contact" className={`py-24 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <div className="flex-1 bg-brand-primary p-12 text-white">
            <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
            <p className="text-white/80 mb-10 text-lg">
              Have a question, a collaboration idea, or just want to say hi? Drop me a message!
            </p>
            <div className="space-y-6">
              <div className="flex items-center">
                <Mail className="w-6 h-6 mr-4" />
                <span>hello@ayushvlogs.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-6 h-6 mr-4" />
                <span>Village Green, India</span>
              </div>
            </div>
          </div>
          
          <div className={`flex-[1.5] p-12 ${isDark ? 'bg-black' : 'bg-white'}`}>
            {formState === 'sent' ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Message Sent!</h3>
                <p className="text-gray-500">Thanks for reaching out. I'll get back to you soon.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-brand-primary font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Name</label>
                    <input 
                      required
                      type="text" 
                      className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-primary outline-none transition-all ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Email</label>
                    <input 
                      required
                      type="email" 
                      className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-primary outline-none transition-all ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Message</label>
                  <textarea 
                    required
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-primary outline-none transition-all ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                    placeholder="Tell me something..."
                  />
                </div>
                <button 
                  disabled={formState === 'sending'}
                  className="w-full bg-brand-primary hover:bg-brand-secondary text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center disabled:opacity-50"
                >
                  {formState === 'sending' ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ isDark }: { isDark: boolean }) => {
  return (
    <footer className={`py-16 ${isDark ? 'bg-black border-t border-gray-800' : 'bg-white border-t border-gray-100'}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-3xl font-bold font-display tracking-tighter mb-6">
              <span className={isDark ? 'text-white' : 'text-gray-900'}>AYUSH</span>
              <span className="text-brand-primary">VLOGS</span>
            </div>
            <p className={`text-lg max-w-md mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Sharing stories of life, travel, and tech from the heart of the village. 
              Subscribe to join the adventure.
            </p>
            <div className="flex space-x-4">
              {[<Youtube />, <Instagram />, <Twitter />].map((icon, i) => (
                <a key={i} href="#" className={`p-3 rounded-full glass transition-all ${isDark ? 'text-white hover:text-brand-primary' : 'text-gray-900 hover:text-brand-primary'}`}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className={`font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Vlogs', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className={`hover:text-brand-primary transition-colors ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className={`font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Newsletter</h4>
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Get notified about new vlogs!</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email" 
                className={`flex-1 px-4 py-2 rounded-l-lg border-y border-l outline-none ${isDark ? 'bg-gray-900 border-gray-800 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
              />
              <button className="bg-brand-primary text-white px-4 py-2 rounded-r-lg hover:bg-brand-secondary transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className={`pt-12 border-t flex flex-col md:flex-row justify-between items-center text-sm ${isDark ? 'border-gray-800 text-gray-500' : 'border-gray-100 text-gray-400'}`}>
          <p>© 2026 Ayush Vlogs. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-primary">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const LoadingScreen = () => {
  return (
    <motion.div 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [1, 0.5, 1]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-4xl font-bold font-display tracking-tighter text-white mb-4"
      >
        AYUSH<span className="text-brand-primary">VLOGS</span>
      </motion.div>
      <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-full h-full bg-brand-primary"
        />
      </div>
    </motion.div>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className={isDark ? 'dark' : ''}>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        
        <main>
          <Hero />
          <About isDark={isDark} />
          <Vlogs isDark={isDark} />
          <Categories isDark={isDark} />
          <VideoSection isDark={isDark} />
          <Testimonials isDark={isDark} />
          <Gallery isDark={isDark} />
          <Contact isDark={isDark} />
        </main>

        <Footer isDark={isDark} />
      </div>
    </div>
  );
}
