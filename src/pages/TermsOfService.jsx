import { motion } from 'framer-motion';

export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg font-sans text-black">
      <div className="max-w-4xl mx-auto brutal-card bg-white p-8 md:p-16">
        <h1 className="text-4xl md:text-6xl font-black uppercase mb-8 border-b-8 border-black pb-4">Terms of Service</h1>
        <div className="space-y-6 font-bold text-lg leading-relaxed">
          <p>Last updated: March 2026</p>
          <p>
            By accessing or using the services of Syncraxis, you agree to be bound by these Terms of Service.
          </p>
          <h2 className="text-2xl font-black uppercase mt-10">1. Acceptance of Terms</h2>
          <p>
            Welcome to Syncraxis. By using our website and services, you accept these terms in full.
          </p>
          <h2 className="text-2xl font-black uppercase mt-10">2. Service Description</h2>
          <p>
            Syncraxis provides high-end engineering, R&D, and digital solutions for startups and enterprises.
          </p>
          <h2 className="text-2xl font-black uppercase mt-10">3. Intellectual Property</h2>
          <p>
            All custom code, designs, and intellectual property developed by Syncraxis remains under our ownership until full payment is received and title is transferred as per contract.
          </p>
          <h2 className="text-2xl font-black uppercase mt-10">4. Limitation of Liability</h2>
          <p>
            Syncraxis shall not be held liable for any indirect or consequential loss arising under these terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
