import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoShowcase from '../components/VideoShowcase';

// Import all media dynamically using Vite's import.meta.glob
const testimonialImages = import.meta.glob('../assets/get-involved/impact-testimonials/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const galleryImages = import.meta.glob('../assets/get-involved/*/*.{jpg,jpeg,png}', { eager: true, query: '?url', import: 'default' });
const galleryVideos = import.meta.glob('../assets/get-involved/*/*.mp4', { eager: true, query: '?url', import: 'default' });

// Provided quotes mapped by name
const rawQuotes = {
  "Ike Chioma Blessing": "My experience with SOWN has been nothing short of transformative. As a final year student, I was fortunate to be part of this initiative, which provided me with invaluable insights into the world beyond academia. The founder, Prof. Chinwe Okoyeuzu, is a remarkable mentor who has dedicated herself to preparing students for life after school.",
  "Ani Chikezie Nelson": "My journey with Sown has been transformative. Under the guidance of my Head of Department, Chinwe Okoyeuzu, I've gained not only academic brilliance but also emotional intelligence and how to be a true leader. She's been more than a mentorâ€”a mother figure who has anchored me in resilience and inspired me to be a beacon for future generations. I'm grateful for the lessons learned and the growth experienced. I'm still learning, but I know that the foundation laid here will carry me through life's challenges.",
  "Ugwu Favour Uchechukwu": "During the my undergraduate studies at the University of Nigeria Nsukka, Enugu Campus, I joined SOWN. It was a life changing experience that opened my eyes to the space of digital skills. During my days there, I had the opportunity to learn essential skills such as content writing and social media management, which have been helping me in one way or the other since after graduation. I was equipped with practical skills. I had my confidence boosted in navigating the digital landscape. I strongly recommend fellow students to take advantage of the opportunity SOWN is giving. These skills can greatly improve your skills and impact your career and personal growth leaving you with rewarding opportunities in the future.",
  "Madu Esther": "School over what next? (SOWN) is such a resourceful platform that has not only equiped students with qualitative and quantitative skills on becoming their own bosses in the tech world but as the name implies SOWN prepares students for life after school. I have been a beneficiary of this amazing opportunity and I would say without mincing words that I have been impacted immensely. From workshops to skills acquisition programs to industrial trainings you name it, SOWN never misses an opportunity to enrich its members. I can work with Microsoft Excel, Microsoft word, Capcut and the likes and even make money from it simply by being a product of SOWN and you too do even better. All you need to do is to be part of the platform, have the willingness to explore and passion for growth.",
  "Chukwuka Esomchimaga Nnamdi": "I had the opportunity to attend the SOWN program organized by our Head of Department, an event that left a lasting impact on my academic journey and personal development. It was inspirational and an eye opener and the valuable insights and skills I gained during SOWN program have been instrumental in shaping my approach to challenges and opportunities alike. During the program, I learned about effective problem-solving strategies, the importance of leadership and teamwork, and how to enhance my communication skills. I was able to implement the things I learned on my own, applying them in various aspects of my academic life to enhance my abilities and nurture my overall development. One of the speakers said something that I cherish deeply: \"it is not a brag if it's true.\" This quote has stuck with me, inspiring me to strive for so many achievements that I can proudly talk about them openly. If people tell me I'm bragging too much, I'll tell them it's not a brag when it's true. The experience was enriching, allowing me to tap into my potential and understand the value of applying learned concepts in practical settings. I am deeply grateful for the SOWN program being held and for the wealth of knowledge and skills I acquired through it. A student attending such a program can gain a multitude of beneficial outcomes including essential skills like problem-solving, leadership, teamwork, effective communication, and adept time management. Moreover, participants can develop crucial abilities such as critical thinking, adaptability in dynamic environments, and heightened confidence in tackling challenges head-on. The program also serves to enhance one's intellect through improved understanding of concepts, fostering analytical thinking, creativity, and imparting practical knowledge that is highly useful for both academic pursuits and future career dealings. I plan on utilizing these skills, abilities, intellect, and knowledge in building myself into a more capable individual, nurturing my growth through continuous learning and application, and grooming myself to become a better person equipped to handle life's complexities. In my future dealings with various things and situations, I intend to apply what I learned from SOWN to navigate challenges effectively, make informed and thoughtful decisions, and contribute positively to my community, thereby making a meaningful impact.",
  "Ogugua Glorious Munachimso": "When I think about my time at SOWN, I realize it was more than just learning digital skills-it was a mindset shift. The zone showed me that as students, we have more to offer than just grades or certificates. Itâ€™s about learning how to thrive wherever we find ourselvesâ€”whether itâ€™s in the labor market, in business, or even in everyday relationships. SOWN challenged me to think outside the box, to stop seeing my time as something to â€œjust pass,â€ and instead invest it into building skills and values that last. It taught me that success is not only about what you know but also about how you can share it, release it, and create impact in others. Thatâ€™s something that goes beyond academics-tâ€™s about leadership, service, and growth. One of the most valuable skills I personally developed is communication. I learned how to express ideas clearly, connect with people, and create influence. And in todayâ€™s world, thatâ€™s a skill that can open doors in almost any space-whether youâ€™re presenting in class, sitting in an interview, or building a business. If thereâ€™s one thing Iâ€™d say to anyone, itâ€™s this: donâ€™t limit yourself. Use every opportunity SOWN offers, not just to learn, but to build yourself into someone who can stand out, adapt, and thrive anywhere",
  "Omereonye Blessing Chiamaka": "The SOWN program has been a game-changer for me! Not only has it positively impacted my life, but it's also broadened my perspective on life, career, and personal growth. I'm Omereonye Blessing Chiamaka, an undergraduate at the University of Nigeria, Enugu campus, and I can confidently say that SOWN has been the jackpot I've been searching for. Through this program, I've gained valuable skills that I'd pay a fortune to learn, including public speaking â€“ a necessity in today's world. I've learned that effective communication is a skill many lack and are willing to pay for, but SOWN taught me its importance and how to master it. One of the most significant takeaways for me is the importance of leaving a legacy wherever I go. This mindset shift has transformed my approach to leadership, and I now strive to make a lasting impact in every space I occupy. I'm grateful for the SOWN program and can wholeheartedly testify to the positive changes it's brought to my life. It's been an incredible journey, and I highly recommend it to anyone looking to level up their skills and mindset.",
  "Nnadi Anthony": "I took a significant step forward by joining the SOWN program, which stands for \"School After, What Next?\" as an undergraduate of the University of Nigeria, Nsukka (UNN).This program is dedicated to preparing graduates for the challenges that lie ahead after school. My decision to join SOWN was a bold one, and it has had a profoundly positive impact on my life. Through SOWN, I've not only learned how to effectively market my skills as a digital marketer but also how to acquire new knowledge from others. The seminars provided by SOWN have motivated me to continuously upskill, and I've found that the program's teachings extend beyond professional life, preparing me for any challenge I may face in the future. So I encourage you all to join the sown team with a clear and focused mindset and with the belief that things will work in your favour.",
  "Immaculate Onyinye": "Sown has produce and is still producing many tech enthusiasts,I started with no knowledge about tech and now I am a certified data analyst. Through the help of sown I was able to receive a 3 months virtual internship in data analytics, where I have been able to have a diverse knowledge working with real life data and still improving everyday all thanks to this program.",
  "Nwachukwu Victoria": "I'm so grateful to be part of this group founded by our HOD. She's doing an amazing job preparing students for life after school, sharing valuable insights and skills that'll definitely come in handy. Her passion band dedication are truly inspiring. I've learned so much already and I'm excited to see what the future holds. Thanks to her, I feel more confident and ready to take on the world. She's making a real difference in our lives.",
  "Oguaju Ikechukwu Dominion": "My experience with SOWN during my undergraduate studies at the University of Nigeria, Nsukka, was truly transformative. It exposed me to the dynamic world of digital skills, which are highly sought after in today's job market. Through SOWN, I acquired in-demand skills like social media management and content writing, which have become valuable sources of income and boosted my confidence in the digital space. The hands-on training and practical knowledge I gained have been instrumental in my professional growth. Additionally, I developed essential soft skills, such as effective communication and digital minute-taking, which have enhanced my interactions in both academic and professional settings. I highly recommend SOWN to fellow students, as investing time and effort in mastering digital skills can significantly impact your career trajectory and foster personal growth. By engaging with SOWN, you can unlock rewarding opportunities and set yourself up for success in a rapidly evolving digital world.",
  "Okeke Precious": "I am privileged to be one of the many persons that gained an insight to what the world outside school really is all because of SOWN. I learned both theoretically and practically from the programs hosted for final year students by Prof Chinwe. I was also lucky to be given a learning device all because of being confident and asking questions. I am currently doing well as a graduate and have consistently applied the knowledge gained.",
  "Ngwu Abel": "SOWN is more than just a human capital development scheme. In a country like Nigeria, where the rate of youth unemployment is alarming, SOWN was established to help reduce it to the barest minimum. I was privileged to be a beneficiary of this scheme while on campus, and it broadened my horizon in ways I least expected at the time. Through the program, I was able to learn and master econometrics with the guidance of the founder of SOWN, Prof. Chinwe Okoyeuzu, and my project supervisor, Dr. Kalu. This skill enabled me to successfully conduct the analysis for my undergraduate project and also assist my classmates in solving analytical challenges in theirs. The knowledge I acquired also proved valuable when my team and I worked on our first academic paper earlier this year. Although the paper is yet to be published, I served as the Analyst, and the results were outstanding. Beyond technical skills, the program gave me the opportunity to meet remarkable professionals who trained us in areas such as LinkedIn Optimization, Business Analysis, Project Management, Microsoft Excel, and more. As I mentioned earlier, SOWN is more than a human capital development schemeâ€”it is a platform that gives both the less privileged and the wealthy equal access to quality learning at no cost. For anyone considering sponsoring this initiative, I strongly encourage you to do so. SOWN is a noble effort in the fight against youth unemployment caused by the lack of necessary skills. Thank you.",
  "Ahuhuegbulem Chidinma Mercy": "I joined SOWN during my undergraduate studies at the University of Nigeria, Nsukka (UNN), and it was a transformative experience that opened my eyes to the world of digital skills. Throughout my time there, I had the opportunity to learn essential skills such as social media management and content writing, which have become invaluable sources of income for me since graduation. The training I received not only equipped me with practical skills but also boosted my confidence in navigating the digital landscape. I encourage fellow students to take full advantage of the resources and opportunities SOWN offers. Dedicating time and effort to these skills can significantly impact your career and personal growth, leading to rewarding opportunities in the future."
};

// Build Testimonials Array dynamically
const allTestimonials = Object.keys(testimonialImages).map((key, index) => {
  const filename = key.split('/').pop();
  const nameParts = filename.split('.')[0].split('-');
  const name = nameParts.map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
  return {
    id: index,
    name: name,
    image: testimonialImages[key],
    quote: rawQuotes[name] || "Loading testimonial..."
  };
});

// Helper to extract media for a given year folder
const getYearMedia = (year) => {
  const media = [];
  
  Object.keys(galleryImages).forEach(key => {
    if (key.includes(`/${year}/`)) {
      media.push({ type: 'image', url: galleryImages[key] });
    }
  });
  
  Object.keys(galleryVideos).forEach(key => {
    if (key.includes(`/${year}/`)) {
      media.push({ type: 'video', url: galleryVideos[key] });
    }
  });

  return media.sort((a, b) => a.url.localeCompare(b.url));
};

export default function Blog() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-slide every 4 seconds, pause on hover
  useEffect(() => {
    if (allTestimonials.length === 0 || isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % allTestimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [allTestimonials.length, isHovered]);

  const itemsToShow = Math.min(3, allTestimonials.length);
  const visibleTestimonials = [];
  for (let i = 0; i < itemsToShow; i++) {
    if (allTestimonials.length > 0) {
      visibleTestimonials.push(allTestimonials[(currentIndex + i) % allTestimonials.length]);
    }
  }

  const yearlyGalleries = [
    { year: "2026", media: getYearMedia("2026") },
    { year: "2025", media: getYearMedia("2025") },
    { year: "2024", media: getYearMedia("2024") },
    { year: "2023", media: getYearMedia("2023") }
  ];

  return (
    <>
      <Helmet>
        <title>Blog, Impact & Media | SOWN</title>
        <meta name="description" content="Read impact stories, view our media gallery, and see how SOWN is transforming lives." />
      </Helmet>

      {/* Header */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Impact & Media</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore the real-world difference SOWN is making through the voices of our community and our visual history.
          </p>
        </div>
      </section>

      {/* New Event Video Showcase */}
      <VideoShowcase />

      {/* Unified Impact / Testimonials Carousel Section */}
      {allTestimonials.length > 0 && (
        <section className="py-24 bg-sown-bg overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-sown-text-heading">Voices of Impact</h2>
            <p className="text-slate-600 mb-16 max-w-2xl mx-auto">Hear directly from the students, graduates, and founders whose lives have been transformed by our programs.</p>
            
            <div 
              className="min-h-[400px]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="grid md:grid-cols-3 gap-8"
                >
                  {visibleTestimonials.map((testimonial) => (
                    <div 
                      key={testimonial.id} 
                      className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left flex flex-col h-full group hover:shadow-lg transition-all duration-300"
                    >
                      <Quote className="w-10 h-10 text-sown-gold/30 mb-6 flex-shrink-0" />
                      
                      {/* Quote container with hover-to-expand logic */}
                      <div className="relative flex-grow flex flex-col mb-8">
                        <div className="max-h-[120px] group-hover:max-h-[400px] overflow-hidden group-hover:overflow-y-auto transition-all duration-500 pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                          <p className="text-slate-700 italic leading-relaxed">
                            "{testimonial.quote}"
                          </p>
                        </div>
                        {/* Fade indicator that disappears on hover */}
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-300"></div>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-auto border-t border-slate-100 pt-6">
                        <div className="w-14 h-14 bg-slate-200 rounded-full overflow-hidden flex-shrink-0 border-2 border-sown-green/20">
                          <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Progress Indicators */}
            <div className="flex justify-center flex-wrap gap-2 mt-12">
              {allTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'bg-sown-green w-8' : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Yearly Media Galleries */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Journey Through the Years</h2>
            <p className="text-slate-600">A visual archive of our bootcamps, summits, and milestones.</p>
          </div>

          {yearlyGalleries.map((yearGroup, index) => {
            if (yearGroup.media.length === 0) return null;

            return (
              <div key={yearGroup.year} className={`mb-20 ${index !== 0 ? 'pt-16 border-t border-sown-divider' : ''}`}>
                <div className="flex items-center gap-4 mb-10">
                  <h3 className="text-4xl font-bold text-sown-green">{yearGroup.year}</h3>
                  <div className="h-px bg-sown-divider flex-grow"></div>
                </div>

                <div className="overflow-hidden w-full relative py-4 group">
                  <div className={`flex gap-6 w-max ${index % 2 === 0 ? 'animate-marquee' : 'animate-marquee-slow'}`}>
                    {[...yearGroup.media, ...yearGroup.media].map((item, idx) => (
                      <div 
                        key={idx} 
                        className="w-[280px] h-[280px] md:w-[350px] md:h-[350px] flex-shrink-0 bg-slate-900 rounded-3xl overflow-hidden shadow-md border border-slate-200 transition-transform duration-300 hover:scale-[1.02]"
                      >
                        {item.type === 'video' ? (
                          <video 
                            src={item.url} 
                            controls 
                            className="w-full h-full object-cover"
                            preload="metadata"
                          />
                        ) : (
                          <img 
                            src={item.url} 
                            alt={`SOWN Event ${yearGroup.year}`} 
                            className="w-full h-full object-cover" 
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
