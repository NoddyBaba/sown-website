import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Target, Heart, Lightbulb, Users, X, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

import originStoryImg from '../assets/origin-story.jpg';
import founderImg from '../assets/founder-chinwe.jpg';
import arubalezeImg from '../assets/team-arubaleze.jpg';
import ebenebeImg from '../assets/team-ebenebe.jpg';
import ikwuegbuenyiImg from '../assets/team-ikwuegbuenyi.jpg';
import okoyeuzuImg from '../assets/team-okoyeuzu.jpg';

export default function About() {
  const [contactPerson, setContactPerson] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!formData.email) return;
    
    const subject = `Contact Request: ${contactPerson}`;
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nTarget Person: ${contactPerson}\n\nMessage:\n${formData.message}`);
    
    window.location.href = `mailto:sowncareerdevelopmentnetwork@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    
    setContactPerson(null);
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

  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Empowerment',
      description: 'Equipping youth with the tools to take control of their own destinies.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community',
      description: 'Building strong networks of support, mentorship, and collaboration.'
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Innovation',
      description: 'Embracing forward-thinking solutions in technology and entrepreneurship.'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Inclusive Growth',
      description: 'Ensuring opportunities are accessible to all, regardless of background.'
    }
  ];

  const team = [
    { name: "BARRISTER ARUBALEZE CHUKWUMA EMMANUEL", role: "TRUSTEE SECRETARY", image: arubalezeImg },
    { name: "ENGR. EBENEBE EMEKA VINCENT", role: "TRUSTEE", image: ebenebeImg },
    { name: "IKWUEGBUENYI NKIRU MEDIATRIX", role: "TRUSTEE", image: ikwuegbuenyiImg },
    { name: "DR. OKOYEUZU UCHE CLETUS", role: "TRUSTEE", image: okoyeuzuImg }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | SOWN</title>
        <meta name="description" content="Learn about the history, founder, and core values of School Over What Next (SOWN)." />
      </Helmet>

      {/* Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About SOWN</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Discover our journey, meet the team, and understand the core values driving our movement.
          </p>
        </div>
      </section>

      {/* History & Origin */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-sown-text-heading">Bridging the Gap: A Personal Message from Our Founder</h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    "Welcome to SOWN Digital Bridge. As an educator and life coach for many years, my greatest passion has always been watching young people discover their power. Yet, I have also seen a recurring and daunting challenge: the gap that exists between the classroom and the real-world job market. SOWN was born from a simple, urgent question our students face every day: 'School is over... what next?'
                  </p>
                  <p>
                    We believe that in this digital age, technology is the great equalizer, and mastery of it is the new language of leadership. We are here to ensure that your answer to that question is one of opportunity, not uncertainty. By providing high-demand digital training and strategic mentorshipâ€”with a special heart for empowering young womenâ€”we are building a generation of self-reliant innovators.
                  </p>
                  <p>
                    We aren't just building careers; we are fostering a movement of inclusive growth that will drive sustainable development in Nigeria and beyond. Whether you are a student seeking a path, a graduate looking for an edge, or a volunteer ready to give back, you have a place here. Letâ€™s cross that bridge together and build a greater tomorrow."
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square md:aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden flex items-center justify-center shadow-md">
                  <img src={originStoryImg} alt="SOWN Origin Story" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-sown-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">The guiding principles that shape everything we do.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-white p-8 h-full rounded-2xl shadow-sm border border-slate-100 text-center hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 mx-auto bg-sown-green/10 text-sown-green rounded-full flex items-center justify-center mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-slate-600 text-sm">{value.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Founder & Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Founder */}
          <div className="mb-20">
            <FadeIn>
              <h2 className="text-3xl font-bold mb-12 text-center">Meet the Founder</h2>
              <div className="max-w-4xl mx-auto bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 relative">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="md:col-span-1">
                    <div className="aspect-square bg-slate-200 rounded-2xl overflow-hidden flex items-center justify-center shadow-md">
                      <img src={founderImg} alt="Prof. Chinwe R. Okoyeuzu" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <h3 className="text-2xl font-bold mb-2">Prof. Chinwe R. Okoyeuzu</h3>
                    <p className="text-sown-green font-medium mb-6">Visionary & Executive Director</p>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Prof. Chinwe R. Okoyeuzu is a distinguished Professor of Finance at the University of Nigeria, Nsukka(Enugu Campus). Over the years, she has taught and mentored numerous undergraduate and postgraduate students, many of whom have gone on to thrive in academia, business, and professional practice. Her academic contributions are widely recognized, with several publications in reputable national and international journals. Beyond her remarkable academic career, Prof. Okoyeuzu is also a life coach and a dedicated mentor, offering guidance and support to students navigating both academic and personal challenges. Her passion led her to establish School Over What Next (SOWN) Career Development Network, a foundation committed to preparing young people for life beyond the classroom.
                    </p>
                    <button 
                      onClick={() => setContactPerson("Prof. Chinwe R. Okoyeuzu")}
                      className="inline-flex items-center gap-2 text-sm font-bold text-sown-green bg-sown-green/10 hover:bg-sown-green/20 px-4 py-2 rounded-full transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Contact Founder
                    </button>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Board Members / Leadership */}
          <div>
            <FadeIn>
              <h2 className="text-3xl font-bold mb-12 text-center">Leadership Team</h2>
            </FadeIn>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {team.map((member, index) => (
                <FadeIn key={index} delay={index * 0.1}>
                  <div className="text-center group flex flex-col h-full">
                    <div className="w-48 h-56 mx-auto bg-slate-100 rounded-2xl overflow-hidden mb-6 flex items-center justify-center shadow-md transition-shadow group-hover:shadow-lg">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
                    </div>
                    <h3 className="text-lg font-bold uppercase">{member.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">{member.role}</p>
                    
                    <div className="mt-auto">
                      <button 
                        onClick={() => setContactPerson(member.name)}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-slate-500 hover:bg-sown-green hover:text-white transition-colors"
                        title={`Contact ${member.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal Overlay for Contacting Board/Founder */}
      {contactPerson && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setContactPerson(null)}
        >
          <div 
            className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setContactPerson(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold mb-2">Message</h3>
            <p className="text-sown-green font-medium mb-6 text-sm">Directing to: {contactPerson}</p>
            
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
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea 
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green outline-none resize-none"
                  placeholder={`Write your message to ${contactPerson.split(' ')[0]}...`}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-sown-green text-white font-bold py-3 rounded-lg hover:bg-sown-green-dark transition-colors mt-2"
              >
                Send via Email
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
