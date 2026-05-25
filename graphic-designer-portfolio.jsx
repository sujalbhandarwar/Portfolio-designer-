import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowRight, ExternalLink } from 'lucide-react';

export default function DesignerPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const portfolioProjects = [
    { id: 1, title: 'Brand Identity System', category: 'branding', image: 'bg-gradient-to-br from-amber-500 to-orange-600' },
    { id: 2, title: 'Social Media Campaign', category: 'social', image: 'bg-gradient-to-br from-rose-500 to-pink-600' },
    { id: 3, title: 'Magazine Layout', category: 'print', image: 'bg-gradient-to-br from-blue-500 to-cyan-600' },
    { id: 4, title: 'Poster Design Series', category: 'poster', image: 'bg-gradient-to-br from-purple-500 to-violet-600' },
    { id: 5, title: 'Product Packaging', category: 'branding', image: 'bg-gradient-to-br from-teal-500 to-emerald-600' },
    { id: 6, title: 'Digital Illustration', category: 'illustration', image: 'bg-gradient-to-br from-indigo-500 to-blue-600' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? portfolioProjects 
    : portfolioProjects.filter(p => p.category === activeFilter);

  const services = [
    { icon: '✏️', title: 'Social Media Design', desc: 'Instagram posts, stories, ads' },
    { icon: '🎨', title: 'Branding & Logo', desc: 'Complete brand identities' },
    { icon: '📱', title: 'UI/UX Design', desc: 'Digital mockups & interfaces' },
    { icon: '📄', title: 'Print Media', desc: 'Flyers, posters, brochures' },
    { icon: '📸', title: 'Photo Editing', desc: 'Product & lifestyle editing' },
    { icon: '🎬', title: 'Motion Graphics', desc: 'Animated assets & video' },
  ];

  const skills = [
    { name: 'Adobe Photoshop', level: 95 },
    { name: 'Illustrator', level: 92 },
    { name: 'Figma', level: 90 },
    { name: 'Typography', level: 88 },
  ];

  return (
    <div className="min-h-screen bg-black text-white" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(217, 119, 6, 0.08) 0%, transparent 50%)'}}>
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-amber-900/20' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter">
            <span className="text-amber-500">DESIGN</span>
            <span className="text-white">.STUDIO</span>
          </div>
          
          <div className="hidden md:flex gap-8">
            {['Work', 'Services', 'About', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-amber-400 transition-colors">
                {item}
              </a>
            ))}
          </div>

          <button className="hidden md:block px-6 py-2 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition-all">
            Hire Me
          </button>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-amber-900/20">
            <div className="flex flex-col gap-4 p-6">
              {['Work', 'Services', 'About', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-amber-400">
                  {item}
                </a>
              ))}
              <button className="px-6 py-2 bg-amber-500 text-black font-bold rounded-lg w-full">
                Hire Me
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <div className="mb-6 inline-block">
            <div className="text-amber-400 font-bold text-sm tracking-widest">CREATIVE FREELANCER</div>
          </div>

          <h1 className="text-7xl md:text-8xl font-black leading-none mb-6 tracking-tight">
            <span className="text-white">GRAPHIC</span>
            <br />
            <span className="text-amber-400">DESIGN</span>
            <br />
            <span className="text-white">PORTFOLIO</span>
          </h1>

          <p className="text-lg text-gray-300 mb-12 max-w-xl mx-auto leading-relaxed">
            Bold designs that make brands stand out. Specializing in branding, social media, print, and digital design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition-all text-lg">
              View My Work →
            </button>
            <button className="px-8 py-4 border-2 border-amber-500 text-amber-400 font-bold rounded-lg hover:bg-amber-500/10 transition-all text-lg">
              Get In Touch
            </button>
          </div>

          <div className="mt-20 grid grid-cols-3 md:grid-cols-6 gap-8 text-center">
            {['Photoshop', 'Illustrator', 'Figma', 'Canva', 'Premiere', 'Lightroom'].map(tool => (
              <div key={tool} className="text-xs font-semibold text-gray-400 opacity-70 hover:opacity-100 transition-opacity">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl opacity-80"></div>
            <div className="absolute -inset-1 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl opacity-20 -z-10"></div>
          </div>

          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-8">
              <span className="text-amber-400">About</span>
              <span className="text-white"> Me</span>
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I'm a creative freelance designer with 6+ years of experience crafting bold, clean, and visually engaging designs that help brands stand out in a crowded market.
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              My approach combines strategic thinking with creative excellence. I believe great design isn't just about aesthetics—it's about solving problems and telling compelling stories.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: '50+', desc: 'Projects Done' },
                { label: '40+', desc: 'Happy Clients' },
                { label: '6+', desc: 'Years Exp.' },
                { label: '100%', desc: 'Satisfaction' }
              ].map((stat, i) => (
                <div key={i} className="p-4 border border-amber-900/30 rounded-lg hover:border-amber-500/50 transition-colors">
                  <div className="text-3xl font-black text-amber-400">{stat.label}</div>
                  <div className="text-sm text-gray-400 mt-1">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black mb-16">
          <span className="text-white">Services I</span>
          <br />
          <span className="text-amber-400">Offer</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div key={i} className="p-8 border border-amber-900/20 rounded-2xl hover:border-amber-500/50 hover:bg-amber-500/5 transition-all group cursor-pointer">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-amber-400 transition-colors">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black mb-12">
          <span className="text-amber-400">Recent</span>
          <span className="text-white"> Work</span>
        </h2>

        <div className="flex gap-3 mb-12 overflow-x-auto pb-4">
          {['all', 'branding', 'social', 'poster', 'illustration', 'print'].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all ${
                activeFilter === filter
                  ? 'bg-amber-500 text-black'
                  : 'border border-amber-900/30 text-gray-300 hover:border-amber-500/50'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <div
              key={project.id}
              className={`group cursor-pointer rounded-2xl overflow-hidden border border-amber-900/20 hover:border-amber-500/50 transition-all ${project.image} h-80 flex items-center justify-center relative`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              <div className="relative z-10 text-center">
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-gray-200 opacity-70">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black mb-16">
          <span className="text-white">Tools &</span>
          <br />
          <span className="text-amber-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {skills.map((skill, i) => (
            <div key={i}>
              <div className="flex justify-between mb-3">
                <span className="font-bold text-lg">{skill.name}</span>
                <span className="text-amber-400 font-bold">{skill.level}%</span>
              </div>
              <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-1000"
                  style={{width: `${skill.level}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Photoshop', 'Illustrator', 'Figma', 'InDesign', 'Premiere Pro', 'Lightroom', 'Canva', 'Procreate'].map(tool => (
            <div key={tool} className="p-4 border border-amber-900/20 rounded-lg text-center hover:border-amber-500/50 transition-colors">
              <span className="font-semibold">{tool}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black mb-16">
          <span className="text-amber-400">Client</span>
          <span className="text-white"> Love</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Sarah Chen', role: 'Startup Founder', text: 'Exceptional work! The branding elevated our entire company.' },
            { name: 'Mike Johnson', role: 'Marketing Director', text: 'Fast turnaround, creative solutions, and amazing results.' },
            { name: 'Emma Davis', role: 'Brand Manager', text: 'Working with this designer was a game-changer for our brand.' }
          ].map((testimonial, i) => (
            <div key={i} className="p-8 border border-amber-900/20 rounded-2xl hover:border-amber-500/50 transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => <span key={j} className="text-amber-400">★</span>)}
              </div>
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 max-w-4xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black mb-4 text-center">
          <span className="text-white">Let's Work</span>
          <br />
          <span className="text-amber-400">Together</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">Have a project in mind? Let's discuss how I can help bring your vision to life.</p>

        <form className="space-y-6 bg-gray-900/50 border border-amber-900/20 rounded-2xl p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>

          <select className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-amber-500 focus:outline-none transition-colors text-gray-400">
            <option>Select Project Type</option>
            <option>Branding</option>
            <option>Social Media</option>
            <option>Print Media</option>
            <option>UI/UX Design</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            placeholder="Project Budget"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
          />

          <textarea
            placeholder="Tell me about your project..."
            rows="5"
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:border-amber-500 focus:outline-none transition-colors resize-none"
          ></textarea>

          <button className="w-full px-8 py-4 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition-all text-lg">
            Send Inquiry →
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-900/20 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-2xl font-black mb-4">
                <span className="text-amber-500">DESIGN</span>
                <span className="text-white">.STUDIO</span>
              </div>
              <p className="text-gray-400">Creating bold designs that make brands stand out.</p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#work" className="hover:text-amber-400 transition-colors">Portfolio</a></li>
                <li><a href="#services" className="hover:text-amber-400 transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-amber-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Behance</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Dribbble</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-amber-900/20 pt-8 flex justify-between items-center text-gray-400">
            <p>&copy; 2024 Design.Studio. All rights reserved.</p>
            <p>sujal@designstudio.com | +91 123 456 7890</p>
          </div>
        </div>
      </footer>
    </div>
  );
}