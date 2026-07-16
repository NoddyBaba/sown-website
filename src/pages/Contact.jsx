import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const encodedSubject = encodeURIComponent(formData.subject);
    const encodedBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:sowncareerdevelopmentnetwork@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const faqs = [
    {
      question: "Who is eligible for SOWN programs?",
      answer: "Our programs are primarily designed for students in their final years and recent graduates in Nigeria looking to build critical skills for the job market or entrepreneurship."
    },
    {
      question: "How can my company partner with SOWN?",
      answer: "Companies can partner with us by sponsoring cohorts, providing internship opportunities, or encouraging employees to join our mentorship network. Please reach out via the contact form to discuss."
    },
    {
      question: "Are the training bootcamps free?",
      answer: "Yes, our core training bootcamps are fully funded by our generous donors and partners to ensure accessibility for all qualified youths."
    },
    {
      question: "How do I volunteer as a mentor?",
      answer: "We are always looking for experienced professionals. You can indicate your interest in the contact form, and our community team will reach out with the next steps."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | SOWN</title>
        <meta name="description" content="Get in touch with SOWN for partnerships, inquiries, or support. Read our FAQs." />
      </Helmet>

      {/* Header */}
      <section className="bg-sown-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-sown-text-heading">Contact Us</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Have questions or want to collaborate? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Subject *</label>
                  <select 
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Partnership/Sponsorship">Partnership/Sponsorship</option>
                    <option value="Mentorship">Mentorship</option>
                    <option value="Program Application">Program Application</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-sown-green focus:border-transparent outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-sown-green text-white font-bold py-3.5 rounded-lg hover:bg-sown-green-dark transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info & FAQs */}
            <div>
              <div className="bg-slate-50 p-8 rounded-3xl mb-12 border border-slate-100">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-sown-green mr-4 shrink-0 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <a href="mailto:sowncareerdevelopmentnetwork@gmail.com" className="text-slate-600 hover:text-sown-green">sowncareerdevelopmentnetwork@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-sown-green mr-4 shrink-0 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <a href="tel:+2348138165590" className="text-slate-600 hover:text-sown-green">+234 813 816 5590</a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-sown-green mr-4 shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">Office</p>
                      <p className="text-slate-600">77 Owerri Road, Enugu, Enugu Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                      <button 
                        className="w-full text-left px-6 py-4 bg-white flex items-center justify-between font-semibold focus:outline-none"
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      >
                        {faq.question}
                        {openFaq === index ? (
                          <ChevronUp className="w-5 h-5 text-sown-green shrink-0 ml-4" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-4" />
                        )}
                      </button>
                      {openFaq === index && (
                        <div className="px-6 pb-4 bg-white text-slate-600">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
