import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function TermsOfService() {
  return (
    <>
      <Helmet>
        <title>Terms of Service | SOWN</title>
      </Helmet>
      <section className="py-24 bg-slate-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-10 rounded-3xl shadow-sm border border-slate-100 mt-10">
          <h1 className="text-4xl font-bold mb-8 text-slate-900">Terms of Service</h1>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
            <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
            <p>Welcome to School Over What Next (SOWN). These Terms of Service outline the rules and regulations for the use of our website and participation in our programs.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>By accessing this website, we assume you accept these terms and conditions. Do not continue to use SOWN's website if you do not agree to take all of the terms and conditions stated on this page.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">2. Program Participation</h2>
            <p>Participation in SOWN programs is subject to application approval. We reserve the right to accept or reject applications at our discretion. Participants are expected to adhere to our code of conduct during all training and mentoring sessions.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">3. Intellectual Property Rights</h2>
            <p>Unless otherwise stated, SOWN and/or its licensors own the intellectual property rights for all material on SOWN. All intellectual property rights are reserved. You may access this from SOWN for your own personal use subjected to restrictions set in these terms and conditions.</p>
            
            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">4. User Content</h2>
            <p>Parts of this website may offer an opportunity for users to post and exchange opinions and information. SOWN does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of SOWN, its agents, or affiliates.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">5. Disclaimer</h2>
            <p>To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will limit or exclude our or your liability for death or personal injury, fraud or fraudulent misrepresentation.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">6. Contact Us</h2>
            <p>If you have any questions about our Terms of Service, please contact us at <strong>sowncareerdevelopmentnetwork@gmail.com</strong>.</p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-100 text-center">
            <Link to="/" className="inline-flex items-center justify-center px-8 py-3 rounded-full text-base font-semibold text-white bg-sown-green hover:bg-sown-green-dark transition-colors">
              Return to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
