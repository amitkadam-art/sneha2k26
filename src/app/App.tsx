import { useState } from 'react';
import { motion } from 'motion/react';
import { useSupabaseAuth } from '@/lib/useSupabaseAuth';
import { AuthContainer } from '@/components/auth/AuthContainer';
import {
  Calendar,
  Code,
  Music,
  Award,
  BookOpen,
  Zap,
  Users,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  ArrowRight,
  ChevronRight,
  LogOut,
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const { user, loading, signOut } = useSupabaseAuth();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thanks for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  // Show auth container if user is logged in
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-amber-950 to-stone-900">
        <div className="animate-pulse text-center">
          <p className="text-2xl font-bold text-amber-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return <AuthContainer />;
  }

  // Show auth page if register button clicked
  if (showAuth) {
    return <AuthContainer />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-stone-900 to-amber-950 text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-amber-950/95 via-stone-900/95 to-amber-950/95 backdrop-blur-lg border-b border-amber-700/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 bg-clip-text text-transparent"
              style={{ fontFamily: "'Tiro Devanagari Marathi', serif" }}
              whileHover={{ scale: 1.05 }}
            >
              स्नेहा 2K26
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'Events', 'Schedule', 'Gallery', 'Sponsors', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-amber-100 hover:text-amber-400 transition-colors relative group"
                  style={{ fontFamily: "'Mukta', sans-serif" }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500 group-hover:w-full transition-all duration-300" />
                </button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAuth(true)}
                className="px-6 py-2 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full font-semibold hover:shadow-lg hover:shadow-amber-600/50 transition-all"
                style={{ fontFamily: "'Mukta', sans-serif" }}
              >
                Register Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-stone-900/95 backdrop-blur-lg border-t border-amber-700/30"
          >
            <div className="px-4 py-4 space-y-3">
              {['Home', 'Events', 'Schedule', 'Gallery', 'Sponsors', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-amber-100 hover:text-amber-400 hover:bg-amber-900/20 rounded-lg transition-colors"
                  style={{ fontFamily: "'Mukta', sans-serif" }}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => {
                  setShowAuth(true);
                  setIsMenuOpen(false);
                }}
                className="w-full px-6 py-2 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full font-semibold"
                style={{ fontFamily: "'Mukta', sans-serif" }}
              >
                Register Now
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-amber-900/30 border border-amber-700/40 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-amber-200" style={{ fontFamily: "'Mukta', sans-serif" }}>वार्षिक सांस्कृतिक आणि तांत्रिक सण</span>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-6" style={{ fontFamily: "'Tiro Devanagari Marathi', serif" }}>
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
                स्नेहा 2K26
              </span>
            </h1>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6 text-amber-100" style={{ fontFamily: "'Martel', serif" }}>
              नवीनता आणि संस्कृतीचा उत्सव
            </h2>

            <p className="text-lg sm:text-xl text-amber-200 mb-10 max-w-2xl mx-auto" style={{ fontFamily: "'Mukta', sans-serif" }}>
              Join us for three days of extraordinary performances, cutting-edge competitions, and
              unforgettable experiences. Where creativity meets technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(217, 119, 6, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full font-semibold text-lg flex items-center gap-2 hover:shadow-lg transition-all"
                style={{ fontFamily: "'Mukta', sans-serif" }}
              >
                Register Now <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-amber-600/60 rounded-full font-semibold text-lg hover:bg-amber-900/20 transition-all"
                style={{ fontFamily: "'Mukta', sans-serif" }}
              >
                View Schedule
              </motion.button>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 left-10 hidden lg:block">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-20 h-20 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl rotate-12 opacity-20"
            />
          </div>
          <div className="absolute bottom-1/4 right-10 hidden lg:block">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-16 h-16 bg-gradient-to-br from-orange-600 to-amber-500 rounded-full opacity-20"
            />
          </div>
        </div>
      </section>

      {/* About Event */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent" style={{ fontFamily: "'Martel', serif" }}>
              स्नेहा 2K26 बद्दल
            </h2>
            <p className="text-xl text-amber-200 max-w-3xl mx-auto" style={{ fontFamily: "'Mukta', sans-serif" }}>
              Sneha 2K26 is the ultimate convergence of technology, culture, and creativity. Experience
              three electrifying days filled with competitions, workshops, performances, and networking
              opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: 'तांत्रिक कार्यक्रम',
                titleEn: 'Technical Events',
                description: 'Hackathons, coding competitions, and tech talks',
                color: 'from-amber-700 to-amber-600',
              },
              {
                icon: Music,
                title: 'सांस्कृतिक कार्यक्रम',
                titleEn: 'Cultural Events',
                description: 'Dance, music, drama, and artistic performances',
                color: 'from-orange-700 to-orange-600',
              },
              {
                icon: Zap,
                title: 'मनोरंजक उपक्रम',
                titleEn: 'Fun Activities',
                description: 'Games, quizzes, and interactive experiences',
                color: 'from-amber-600 to-orange-600',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="p-8 bg-stone-800/50 backdrop-blur-sm rounded-2xl border border-amber-800/30 hover:border-amber-600/50 transition-all">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Martel', serif" }}>{item.title}</h3>
                  <h4 className="text-lg text-amber-300 mb-3" style={{ fontFamily: "'Mukta', sans-serif" }}>{item.titleEn}</h4>
                  <p className="text-amber-200" style={{ fontFamily: "'Mukta', sans-serif" }}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Featured Events
            </h2>
            <p className="text-xl text-gray-400">Explore our diverse range of competitions and activities</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Code,
                title: 'Code Sprint',
                description: '24-hour hackathon with exciting prizes',
                category: 'Technical',
                image: 'https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaGFja2F0aG9uJTIwY29kaW5nJTIwZXZlbnR8ZW58MXx8fHwxNzcxNzgxMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Music,
                title: 'Battle of Bands',
                description: 'Rock the stage with your band',
                category: 'Cultural',
                image: 'https://images.unsplash.com/photo-1559582759-e86a26070265?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZmVzdGl2YWwlMjBzdGFnZSUyMGxpZ2h0cyUyMGNvbmNlcnR8ZW58MXx8fHwxNzcxNzgxMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: BookOpen,
                title: 'Tech Workshops',
                description: 'Learn from industry experts',
                category: 'Workshop',
                image: 'https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHN0dWRlbnRzJTIwbGVhcm5pbmclMjB0b2dldGhlcnxlbnwxfHx8fDE3NzE3ODEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Award,
                title: 'Dance Competition',
                description: 'Show your moves and win big',
                category: 'Cultural',
                image: 'https://images.unsplash.com/photo-1761487184147-1a1b17af05d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGRhbmNlJTIwcGVyZm9ybWFuY2UlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzE3NDYzOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Zap,
                title: 'AI/ML Challenge',
                description: 'Build intelligent solutions',
                category: 'Technical',
                image: 'https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaGFja2F0aG9uJTIwY29kaW5nJTIwZXZlbnR8ZW58MXx8fHwxNzcxNzgxMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Users,
                title: 'Drama Fest',
                description: 'Theatrical performances',
                category: 'Cultural',
                image: 'https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2QlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NzE3ODEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: BookOpen,
                title: 'Design Sprint',
                description: 'UI/UX design competition',
                category: 'Workshop',
                image: 'https://images.unsplash.com/photo-1763909855036-46b3be5085b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwY3JlYXRpdmUlMjBnYWxsZXJ5fGVufDF8fHx8MTc3MTc4MTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
              },
              {
                icon: Award,
                title: 'Gaming Arena',
                description: 'E-sports tournaments',
                category: 'Competition',
                image: 'https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2QlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NzE3ODEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
              },
            ].map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-teal-600/50 transition-all">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-teal-600/90 backdrop-blur-sm rounded-full text-xs font-semibold">
                      {event.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <event.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-teal-400 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">{event.description}</p>
                    <button className="flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors group/btn">
                      Learn More
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Timeline */}
      <section id="schedule" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent">
              Event Schedule
            </h2>
            <p className="text-xl text-gray-400">Three days of non-stop action</p>
          </motion.div>

          <div className="space-y-12">
            {[
              {
                day: 'Day 1',
                date: 'March 15, 2026',
                events: [
                  { time: '09:00 AM', title: 'Opening Ceremony', description: 'Grand inauguration with chief guests' },
                  { time: '11:00 AM', title: 'Code Sprint Begins', description: '24-hour hackathon kickoff' },
                  { time: '02:00 PM', title: 'Tech Workshop', description: 'AI/ML fundamentals workshop' },
                  { time: '06:00 PM', title: 'Cultural Evening', description: 'Dance and music performances' },
                ],
              },
              {
                day: 'Day 2',
                date: 'March 16, 2026',
                events: [
                  { time: '10:00 AM', title: 'Design Sprint', description: 'UI/UX competition' },
                  { time: '12:00 PM', title: 'Battle of Bands', description: 'Live music competition' },
                  { time: '03:00 PM', title: 'Gaming Tournament', description: 'E-sports competitions' },
                  { time: '07:00 PM', title: 'Drama Performances', description: 'Theatrical shows' },
                ],
              },
              {
                day: 'Day 3',
                date: 'March 17, 2026',
                events: [
                  { time: '10:00 AM', title: 'Final Presentations', description: 'Hackathon project demos' },
                  { time: '02:00 PM', title: 'Dance Competition', description: 'Grand finale dance battle' },
                  { time: '05:00 PM', title: 'Prize Distribution', description: 'Awards and recognition' },
                  { time: '07:00 PM', title: 'Closing Ceremony', description: 'Farewell celebration' },
                ],
              },
            ].map((day, dayIndex) => (
              <motion.div
                key={dayIndex}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: dayIndex * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="px-6 py-3 bg-gradient-to-r from-teal-600 to-orange-500 rounded-2xl">
                    <div className="text-2xl font-bold">{day.day}</div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-5 h-5" />
                    <span className="text-lg">{day.date}</span>
                  </div>
                </div>

                <div className="relative pl-8 border-l-2 border-teal-600/30 space-y-8">
                  {day.events.map((event, eventIndex) => (
                    <motion.div
                      key={eventIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: eventIndex * 0.05 }}
                      className="relative"
                    >
                      <div className="absolute -left-[39px] w-4 h-4 bg-orange-500 rounded-full border-4 border-slate-950" />
                      <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-teal-600/50 transition-all hover:translate-x-2">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          <div className="px-4 py-2 bg-teal-700/20 rounded-lg text-teal-300 font-semibold text-sm whitespace-nowrap">
                            {event.time}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold mb-1">{event.title}</h4>
                            <p className="text-gray-400">{event.description}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent">
              Gallery
            </h2>
            <p className="text-xl text-gray-400">Memories from previous editions</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'https://images.unsplash.com/photo-1559582759-e86a26070265?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZmVzdGl2YWwlMjBzdGFnZSUyMGxpZ2h0cyUyMGNvbmNlcnR8ZW58MXx8fHwxNzcxNzgxMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1761487184147-1a1b17af05d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGRhbmNlJTIwcGVyZm9ybWFuY2UlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzE3NDYzOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaGFja2F0aG9uJTIwY29kaW5nJTIwZXZlbnR8ZW58MXx8fHwxNzcxNzgxMzgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHN0dWRlbnRzJTIwbGVhcm5pbmclMjB0b2dldGhlcnxlbnwxfHx8fDE3NzE3ODEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2QlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NzE3ODEzODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
              'https://images.unsplash.com/photo-1763909855036-46b3be5085b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwY3JlYXRpdmUlMjBnYWxsZXJ5fGVufDF8fHx8MTc3MTc4MTM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
            ].map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="relative overflow-hidden rounded-2xl aspect-square group cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent">
              Our Sponsors
            </h2>
            <p className="text-xl text-gray-400">Proudly supported by industry leaders</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Title Sponsor', 'Platinum', 'Gold', 'Silver', 'Bronze', 'Media Partner', 'Tech Partner', 'Food Partner'].map(
              (sponsor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 hover:border-teal-600/50 transition-all flex items-center justify-center aspect-square"
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">🏆</div>
                    <div className="text-sm text-gray-400">{sponsor}</div>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-400">Have questions? We're here to help!</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Email</h3>
                    <p className="text-gray-400">sneha2k26@college.edu</p>
                    <p className="text-gray-400">info@sneha2k26.com</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Phone</h3>
                    <p className="text-gray-400">+91 98765 43210</p>
                    <p className="text-gray-400">+91 98765 43211</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Location</h3>
                    <p className="text-gray-400">College Campus</p>
                    <p className="text-gray-400">City, State - 123456</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:border-teal-600 transition-colors text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:border-teal-600 transition-colors text-white"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:border-teal-600 transition-colors resize-none text-white"
                    placeholder="Your message"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-teal-600 to-orange-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4">
                Sneha 2K26
              </h3>
              <p className="text-gray-400">
                The ultimate cultural and technical fest celebrating innovation, creativity, and culture.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {['Home', 'Events', 'Schedule', 'Gallery', 'Sponsors', 'Contact'].map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="block text-gray-400 hover:text-teal-400 transition-colors"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, color: 'from-orange-500 to-pink-500' },
                  { icon: Facebook, color: 'from-teal-500 to-cyan-500' },
                  { icon: Twitter, color: 'from-teal-400 to-cyan-400' },
                  { icon: Linkedin, color: 'from-teal-600 to-cyan-600' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1, y: -5 }}
                    className={`w-12 h-12 bg-gradient-to-br ${social.color} rounded-xl flex items-center justify-center hover:shadow-lg transition-all`}
                  >
                    <social.icon className="w-6 h-6 text-white" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-center text-gray-400">
            <p>© 2026 Sneha 2K26. All rights reserved. Made with 🧡 by the organizing committee.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-teal-600 to-orange-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-orange-500/50 transition-all z-40"
      >
        <ChevronRight className="w-6 h-6 text-white -rotate-90" />
      </motion.button>
    </div>
  );
}

export default App;