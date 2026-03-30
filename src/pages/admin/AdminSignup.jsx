import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, ShieldCheck } from 'lucide-react';

export default function AdminSignup() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-brutal-bg p-6 relative overflow-hidden font-sans">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md brutal-card p-10 bg-white relative z-10"
      >
        <div className="relative z-10">
          <div className="w-20 h-20 border-4 border-black bg-brutal-blue flex items-center justify-center mx-auto mb-8 shadow-brutal-sm -rotate-3">
            <UserPlus size={40} className="text-black" />
          </div>
          
          <h2 className="text-4xl font-black text-black text-center mb-2 uppercase tracking-tighter">INITIALIZE NODE</h2>
          <p className="text-gray-500 text-center mb-10 font-black uppercase text-[10px] tracking-[0.3em]">Access Credential Request</p>

          <form onSubmit={(e) => { e.preventDefault(); navigate('/admin/login'); }} className="space-y-6">
            <div>
              <label className="brutal-label text-xs">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={18} className="text-gray-400 group-focus-within:text-black transition-colors" />
                </div>
                <input 
                  type="text" 
                  required 
                  className="brutal-input pl-12" 
                  placeholder="Subject 01" 
                />
              </div>
            </div>
            
            <div>
              <label className="brutal-label text-xs">Corporate Email</label>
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
              <label className="brutal-label text-xs">Access PIN</label>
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

            <div className="flex items-center gap-2 p-3 bg-brutal-lime/20 border-2 border-dashed border-black rounded-lg mb-6">
                <ShieldCheck size={20} className="text-green-600" />
                <span className="text-[10px] font-black uppercase text-black italic">Verification Protocol Pending</span>
            </div>

            <button type="submit" className="brutal-btn w-full text-xl py-6 flex items-center justify-center gap-3 bg-brutal-yellow">
              REQUEST ACCESS
            </button>
          </form>
          
          <p className="text-center text-gray-500 text-xs mt-10 font-bold uppercase tracking-widest">
            Already authorized? <Link to="/admin/login" className="text-black font-black underline decoration-2 underline-offset-4 hover:bg-brutal-blue transition-all">Execute Login</Link>
          </p>
        </div>
      </motion.div>

      {/* Shapes decoration */}
      <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-brutal-pink border-4 border-black rotate-45 opacity-20 hidden lg:block"></div>
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-brutal-purple border-4 border-black -rotate-12 opacity-20 hidden lg:block"></div>
    </div>
  );
}
