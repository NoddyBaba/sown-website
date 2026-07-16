import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeartHandshake, Gift, GraduationCap, Briefcase, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function GetInvolved() {
  const [activeModal, setActiveModal] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!formData.email) return;
    
    let subject = "SOWN Inquiry";
    if (activeModal === 'donate') subject = "Donation Inquiry";
    else if (activeModal === 'partner') subject = "Corporate Partnership Inquiry";
    else if (activeModal === 'volunteer') subject = "Volunteer/Mentor Application";
    
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    
    window.location.href = `mailto:sowncareerdevelopmentnetwork@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    
    setActiveModal(null);
    setFormData({ name: '', email: '', message: '' });
  };

  const FadeIn = ({ children, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );

  const waysToEngage = [
    {
      id: "donate",
      icon: <Gift className="w-8 h-8 text-sown-green" />,
      title: "Make a Donation",
      description: "Your financial support directly funds training programs, resources, and stipends for students.",
      actionText: "Donate Now"
    },
    {
      id: "partner",
      icon: <Briefcase className="w-8 h-8 text-sown-gold" />,
      title: "Corporate Partnership",
      description: "Collaborate with us to hire our graduates or sponsor our bootcamps and workshops.",
      actionText: "Become a Partner"
    },
    {
      id: "volunteer",
      icon: <HeartHandshake className="w-8 h-8 text-sky-500" />,
      title: "Volunteer & Mentor",
      description: "Share your expertise. We are always looking for industry professionals to mentor our cohorts.",
      actionText: "Join as Mentor"
    },
    {
      id: "student",
      icon: <GraduationCap className="w-8 h-8 text-indigo-500" />,
      title: "For Students",
      description: "Are you a recent graduate looking for guidance? Join our community and access our resources.",
      actionText: "Apply to Programs"
    }
  ];

  const getModalTitle = () => {
    if (activeModal === 'donate') return "Make a Donation";
    if (activeModal === 'partner') return "Corporate Partnership";
    if (activeModal === 'volunteer') return "Volunteer & Mentor";
    return "";
  };

  return (
    <>
      <Helmet>
        <title>Get Involved | SOWN</title>
        <meta name="description" content="Discover how you can partner, donate, volunteer, or mentor with SOWN to empower Nigerian youth." />
      </Helmet>

      {/* Header */}
      <section className="bg-slate-900 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Be Part of the Solution</h1>
          <p className="text-xl text-slate-300">
            Whether you want to sponsor a student, share your skills, or hire fresh talent, your involvement drives our movement forward.
          </p>
        </div>
      </section>

      {/* Action Hub */}
      <section className="py-20 bg-sown-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {waysToEngage.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.1}>
                <div className="bg-white p-10 h-full rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all text-center flex flex-col">
                  <div className="w-20 h-20 mx-auto bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <h2 className="text-2xl font-bold mb-4">{item.title}</h2>
                  <p className="text-slate-600 mb-8 max-w-sm mx-auto flex-grow">
                    {item.description}
                  </p>
                  
                  <div className="mt-auto">
                    {item.id === 'student' ? (
                      <Link
                        to="/programs"
                        className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base font-semibold text-white bg-sown-green hover:bg-sown-green-dark transition-colors"
                      >
                        {item.actionText}
                      </Link>
                    ) : (
                      <button
                        onClick={() => setActiveModal(item.id)}
                        className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base font-semibold text-white bg-sown-green hover:bg-sown-green-dark transition-colors"
                      >
                        {item.actionText}
                      </button>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="py-16 bg-sown-gold text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <FadeIn delay={0.1}>
            <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
            <div className="font-medium text-amber-900">Graduates Trained</div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-4xl md:text-5xl font-bold mb-2">20+</div>
            <div className="font-medium text-amber-900">Corporate Partners</div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="text-4xl md:text-5xl font-bold mb-2">20+</div>
            <div className="font-medium text-amber-900">Active Mentors</div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="text-4xl md:text-5xl font-bold mb-2">90%</div>
            <div className="font-medium text-amber-900">Employment Rate</div>
          </FadeIn>
        </div>
      </section>

      {/* Modal Overlay */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold mb-2">{getModalTitle()}</h3>
            <p className="text-slate-600 mb-6 text-sm">Please fill out your details and we will direct your inquiry to the right team.</p>
            
            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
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
                <label className="block text-sm font-medium text-slate-700 mb-1">Additional Information</label>
                <textarea 
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green outline-none resize-none"
                  placeholder="Tell us a bit about how you'd like to help..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-sown-green text-white font-bold py-3 rounded-lg hover:bg-sown-green-dark transition-colors mt-2"
              >
                Continue via Email
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
