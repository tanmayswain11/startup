import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg font-sans">
      <div className="max-w-4xl mx-auto brutal-card bg-white p-8 md:p-16">
        <h1 className="text-4xl md:text-6xl font-black uppercase mb-8 border-b-8 border-black pb-4">Privacy Policy</h1>
        <div className="space-y-6 font-bold text-lg leading-relaxed text-black">
          <p>Last updated: March 2026</p>
          <p>
            At Syncraxis, we take your privacy seriously. This policy describes how we collect, use, and handle your information when you use our services.
          </p>
          <h2 className="text-2xl font-black uppercase mt-10">1. Data Collection</h2>
          <p>
            We collect information you provide directly to us, such as when you create an account, request a service, or communicate with us.
          </p>
          <h3 className="text-xl font-black uppercase">2. Use of Information</h3>
          <p>
            We use the information we collect to provide, maintain, and improve our services, and to communicate with you about your projects.
          </p>
          <h3 className="text-xl font-black uppercase">3. Data Security</h3>
          <p>
            We implement high-security measures to protect your personal data from unauthorized access or disclosure.
          </p>
        </div>
      </div>
    </div>
  );
}
