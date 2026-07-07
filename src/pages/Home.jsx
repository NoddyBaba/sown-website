import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code, Briefcase, Target } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import heroImage from '../assets/hero-image.jpg';
import bgSown from '../assets/bg-sown.jpg';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>SOWN - School Over What Next | Youth Empowerment Nigeria</title>
        <meta name="description" content="SOWN equips students and recent graduates with skills, opportunities, networking, and support to build a life using technology and entrepreneurship." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="relative bg-sown-bg pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sown-green/10 text-sown-green font-medium text-sm mb-6">
                <Target className="w-4 h-4" />
                Empowering Nigeria's Youth
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6">
                Transforming <span className="text-sown-green">"What's Next?"</span> into Opportunity
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                We aren't just building careers; we are fostering a movement of inclusive growth that will drive sustainable development in Nigeria and beyond.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/get-involved"
                  className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent rounded-full shadow-sm text-base font-semibold text-white bg-sown-green hover:bg-sown-green-light transition-all transform hover:-translate-y-0.5"
                >
                  Join the Movement
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-slate-200 rounded-full text-base font-semibold text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all"
                >
                  Explore Programs
                </Link>
              </div>
            </div>
            
            <div className="relative mt-12 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-sown-green/20 to-sown-gold/20 rounded-3xl transform rotate-3 scale-105"></div>
              <div className="relative bg-white p-2 rounded-3xl shadow-xl">
                <div className="aspect-[4/3] rounded-2xl flex items-center justify-center overflow-hidden">
                  <img src={heroImage} alt="Students and graduates" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision / What We Do */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl mb-6">Bridging the Gap from Classroom to Career</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Our mission is to equip students and recent graduates with critical digital, social and entrepreneurial skills. We exist to foster self-reliance and create pathways for inclusive growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-sown-bg p-8 rounded-2xl border border-sown-divider hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-sown-green/10 rounded-xl flex items-center justify-center text-sown-green mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Girl Empowerment</h3>
              <p className="text-slate-600">
                Restoring the dignity of young women through mentorship, self-discovery, and leadership training.
              </p>
            </div>
            
            <div className="bg-sown-bg p-8 rounded-2xl border border-sown-divider hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-sown-gold/10 rounded-xl flex items-center justify-center text-sown-gold mb-6">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Digital Bootcamp</h3>
              <p className="text-slate-600">
                Equipping graduates with high-demand tech skills like development and data analysis for the modern economy.
              </p>
            </div>

            <div className="bg-sown-bg p-8 rounded-2xl border border-sown-divider hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center text-sky-500 mb-6">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Entrepreneurship</h3>
              <p className="text-slate-600">
                Turning innovative ideas into sustainable businesses through structuring, funding, and mentorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact/Call to action banner */}
      <section className="py-24 relative overflow-hidden bg-slate-900">
        {/* Parallax Background Image with SOWN Green Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url(${bgSown})`,
              backgroundAttachment: 'fixed',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>
          <div className="absolute inset-0 bg-sown-green/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-sown-green/80"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl text-white mb-6">Ready to Shape the Future?</h2>
          <p className="text-sown-green-light text-lg mb-10 max-w-2xl mx-auto">
            Whether you are a student looking for guidance, or a partner wanting to make an impact, there is a place for you in the SOWN community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/get-involved"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent rounded-full text-base font-semibold text-sown-green bg-sown-gold hover:bg-sown-gold-dark hover:text-white transition-colors"
            >
              Partner With Us
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white/20 rounded-full text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              For Students
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
