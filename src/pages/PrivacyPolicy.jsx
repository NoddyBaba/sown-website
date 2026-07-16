import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | SOWN</title>
      </Helmet>
      <section className="py-24 bg-slate-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-10 rounded-3xl shadow-sm border border-slate-100 mt-10">
          <h1 className="text-4xl font-bold mb-8 text-slate-900">Privacy Policy</h1>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
            <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
            <p>At School Over What Next (SOWN), we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or participate in our programs.</p>
            
            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">1. Information We Collect</h2>
            <p>We may collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our programs, when you participate in activities on the website, or otherwise when you contact us. The personal information that we collect depends on the context of your interactions with us and the website, the choices you make, and the products and features you use.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">2. How We Use Your Information</h2>
            <p>We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>To facilitate account creation and logon process.</li>
              <li>To send administrative information to you.</li>
              <li>To fulfill and manage your applications and inquiries.</li>
              <li>To respond to user inquiries and offer support to users.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">3. Will Your Information Be Shared With Anyone?</h2>
            <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We do not sell your personal information to third parties.</p>

            <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">4. Contact Us</h2>
            <p>If you have questions or comments about this notice, you may email us at <strong>sowncareerdevelopmentnetwork@gmail.com</strong> or by post to:</p>
            <p>School Over What Next (SOWN)<br/>77 Owerri Road, Enugu, Enugu Nigeria</p>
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
