import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldAlert, Shield, ArrowRight } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-brutal-bg p-6 relative overflow-hidden font-sans">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md brutal-card p-10 bg-white relative z-10"
      >
        <div className="relative z-10">
          <div className="w-20 h-20 border-4 border-black bg-brutal-pink flex items-center justify-center mx-auto mb-8 shadow-brutal-sm rotate-3">
            <ShieldAlert size={40} className="text-black" />
          </div>
          
          <h2 className="text-4xl font-black text-black text-center mb-2 uppercase tracking-tighter">SECURE ACCESS</h2>
          <p className="text-gray-500 text-center mb-10 font-black uppercase text-[10px] tracking-[0.3em]">Authentication Protocol Required</p>

          <form onSubmit={(e) => { e.preventDefault(); navigate('/admin/dashboard'); }} className="space-y-8">
            <div>
              <label className="brutal-label text-xs">Admin Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={18} className="text-gray-400 group-focus-within:text-black transition-colors" />
                </div>
                <input 
                  type="email" 
                  required 
                  className="brutal-input pl-12" 
                  placeholder="admin@syncraxis.com" 
                />
              </div>
            </div>
            
            <div>
              <label className="brutal-label text-xs">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-400 group-focus-within:text-black transition-colors" />
                </div>
                <input 
                  type="password" 
                  required 
                  className="brutal-input pl-12" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <div className="p-6 bg-brutal-yellow border-4 border-black shadow-brutal-sm -rotate-1">
              <label className="brutal-label text-xs flex items-center gap-2">
                <Shield size={16} /> Security Code
              </label>
              <input 
                type="text" 
                required 
                defaultValue="admin123"
                className="w-full bg-white border-4 border-black px-4 py-3 font-mono font-black tracking-[0.5em] text-center text-xl shadow-none focus:bg-brutal-lime transition-all" 
                placeholder="****" 
              />
              <p className="text-[10px] text-black font-black mt-4 text-center uppercase tracking-widest opacity-60">TESTING_KEY: admin123</p>
            </div>

            <button type="submit" className="brutal-btn w-full text-xl py-6 flex items-center justify-center gap-3 bg-brutal-lime">
              AUTHENTICATE <ArrowRight size={24} />
            </button>
          </form>
          
          <p className="text-center text-gray-500 text-xs mt-10 font-bold uppercase tracking-widest">
            Need node access? <Link to="/admin/signup" className="text-black font-black underline decoration-2 underline-offset-4 hover:bg-brutal-pink transition-all">Apply here</Link>
          </p>
        </div>
      </motion.div>
      
      {/* Decorative floating elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-brutal-blue border-4 border-black rounded-full shadow-brutal opacity-20 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-brutal-lime border-4 border-black rotate-12 shadow-brutal opacity-20 animate-float-delayed"></div>
    </div>
  );
}
