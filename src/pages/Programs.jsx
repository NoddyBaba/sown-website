import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Code, Briefcase, Sparkles, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import programRtdlImg from '../assets/program-rtdl.png';
import programDigitalImg from '../assets/program-digital.png';
import programIncubationImg from '../assets/program-incubation.png';

export default function Programs() {
  const [activeModal, setActiveModal] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', reason: '' });

  const programs = [
    {
      id: 1,
      idStr: 'rtdl',
      title: "Girl Empowerment: Restoring the Dignity of Ladies (RTDL)",
      icon: <Sparkles className="w-8 h-8 text-sown-green" />,
      description: "A specialized initiative focused on empowering young women through mentorship, self-discovery, and leadership training. We aim to restore dignity, build unshakable confidence, and equip ladies to take up leadership roles in their communities and careers.",
      features: ["Mentorship and counseling", "Confidence building workshops", "Leadership and career guidance"],
      expectations: "We seek dedicated young women ready to commit to personal growth, attend all mentoring sessions, and actively participate in community leadership projects.",
      image: programRtdlImg
    },
    {
      id: 2,
      idStr: 'digital',
      title: "Digital Bootcamp",
      icon: <Code className="w-8 h-8 text-sown-gold" />,
      description: "An intensive training program designed to equip students and recent graduates with high-demand tech skills. We cover web development, data analysis, and digital marketing to ensure our participants are ready for the modern digital economy.",
      features: ["Hands-on tech projects", "Expert-led practical sessions", "Portfolio building"],
      expectations: "Applicants must commit to a rigorous schedule, possess a strong passion for learning technology, and be ready to complete demanding weekly projects.",
      image: programDigitalImg
    },
    {
      id: 3,
      idStr: 'incubation',
      title: "Entrepreneurship Incubation",
      icon: <Briefcase className="w-8 h-8 text-sky-500" />,
      description: "We help aspiring young founders turn their innovative ideas into viable, sustainable businesses. Our incubation process provides the structuring, funding guidance, and strategic mentorship needed to launch and grow a successful startup.",
      features: ["Business structuring", "Market validation strategies", "Access to funding networks"],
      expectations: "You should have a clear, innovative business idea or an early-stage startup, be open to mentorship and critical feedback, and be ready to pitch to potential investors.",
      image: programIncubationImg
    }
  ];

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.name || !formData.phone || !formData.reason) return;
    
    const selectedProgram = programs.find(p => p.id === activeModal);
    if (!selectedProgram) return;

    const subject = `Program Application: ${selectedProgram.title}`;
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(`Application for: ${selectedProgram.title}\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nWhy do you want to join this program?\n${formData.reason}`);
    
    window.location.href = `mailto:sowncareerdevelopmentnetwork@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    
    setActiveModal(null);
    setFormData({ name: '', email: '', phone: '', reason: '' });
  };

  const activeProgram = programs.find(p => p.id === activeModal);

  return (
    <>
      <Helmet>
        <title>Our Programs | SOWN</title>
        <meta name="description" content="Explore SOWN's programs designed to empower Nigerian youth through Girl Empowerment, Digital Bootcamps, and Entrepreneurship Incubation." />
      </Helmet>

      {/* Header */}
      <section className="bg-sown-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-sown-text-heading">Our Programs</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Actionable training and supportive initiatives designed to seamlessly transition youth from the classroom to a thriving career and empowered life.
          </p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <div key={program.id} id={program.idStr} className={`flex flex-col md:flex-row gap-12 items-center pt-24 -mt-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2">
                  <div className="aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden shadow-sm">
                    <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 border border-slate-100 shadow-sm">
                    {program.icon}
                  </div>
                  <h2 className="text-3xl font-bold">{program.title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {program.description}
                  </p>
                  <ul className="space-y-3">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-slate-700">
                        <div className="w-2 h-2 rounded-full bg-sown-green mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <button
                      onClick={() => setActiveModal(program.id)}
                      className="inline-flex items-center font-semibold text-sown-green hover:text-sown-green-dark transition-colors"
                    >
                      Apply Now <ArrowRight className="ml-2 w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Empower the Next Generation</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Our programs rely on the generous support of partners and volunteers. Help us expand our reach and impact more lives.
          </p>
          <Link
            to="/get-involved"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent rounded-full text-base font-semibold text-slate-900 bg-sown-gold hover:bg-sown-gold-light transition-colors"
          >
            Become a Partner
          </Link>
        </div>
      </section>

      {/* Application Modal Overlay */}
      {activeModal && activeProgram && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Apply for Program</h3>
              <p className="text-sown-green font-medium text-sm mb-4">{activeProgram.title}</p>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-2">
                <h4 className="font-semibold text-slate-800 text-sm mb-1">What to Expect:</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{activeProgram.expectations}</p>
              </div>
            </div>
            
            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green outline-none"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green outline-none"
                  placeholder="+234..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Why do you want to join? *</label>
                <textarea 
                  required
                  rows="3"
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green outline-none resize-none"
                  placeholder="Tell us briefly about your motivation..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-sown-green text-white font-bold py-3 rounded-lg hover:bg-sown-green-dark transition-colors mt-2"
              >
                Submit Application via Email
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
