import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Star, Zap, Send, CheckCircle } from 'lucide-react';
import { getData, saveData } from '../utils/dataStore';

export default function Feedback() {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Core Logic: Save to dataStore
    const db = getData();
    const newFeedback = {
      id: Date.now(),
      name,
      role,
      content,
      rating
    };
    
    const updatedDb = {
      ...db,
      feedback: [newFeedback, ...db.feedback]
    };
    
    saveData(updatedDb);
    setSubmitted(true);
    
    // Clear form
    setName('');
    setRole('');
    setContent('');
    setRating(5);
    
    setTimeout(() => setSubmitted(false), 5000);
  };
  
  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg relative overflow-hidden flex items-center justify-center font-sans">
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="brutal-card max-w-2xl w-full p-12 bg-white relative z-10 shadow-brutal-lg border-8"
      >
        {!submitted ? (
          <>
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="w-24 h-24 border-6 border-black bg-brutal-yellow flex items-center justify-center shadow-brutal-sm rotate-6 hover:rotate-0 transition-transform">
                <Zap className="text-black w-12 h-12 fill-black animate-pulse" />
              </div>
              <div className="text-center md:text-left">
                <div className="brutal-pill bg-brutal-pink mb-4 text-[10px] tracking-[0.3em] font-black">Protocol: Feedback_Transmission</div>
                <h1 className="text-5xl md:text-6xl font-black text-black leading-none uppercase tracking-tighter">VOICE OF <span className="bg-brutal-blue px-3 border-4 border-black inline-block -rotate-1 shadow-brutal pb-3 text-black">CLIENT.</span></h1>
              </div>
            </div>

            <p className="text-xl font-bold text-black leading-relaxed mb-12 border-l-8 border-brutal-lime pl-8">
              How was your experience working with Syncraxis? Your feedback helps us build better digital futures.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="brutal-label text-xs">Operator Name</label>
                  <input 
                    type="text" 
                    required 
                    className="brutal-input shadow-none" 
                    placeholder="Subject Alias" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="brutal-label text-xs">Corporate Position</label>
                  <input 
                    type="text" 
                    required
                    className="brutal-input shadow-none" 
                    placeholder="Entity Role" 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="brutal-label text-xs mb-4">System Performance (Rating)</label>
                <div className="flex gap-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star} 
                      type="button" 
                      onClick={() => setRating(star)}
                      className={`w-14 h-14 border-4 border-black rounded-[15px] transition-all duration-300 flex items-center justify-center ${
                        rating >= star 
                        ? 'bg-brutal-yellow text-black shadow-brutal-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none' 
                        : 'bg-white text-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <Star size={32} className={rating >= star ? 'fill-current' : ''} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="brutal-label text-xs mb-4">Transmission Payload (Feedback)</label>
                <textarea 
                  rows="6" 
                  required 
                  className="brutal-input resize-none shadow-none" 
                  placeholder="Tell us about the project and your experience..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>
              </div>
              
              <button type="submit" className="brutal-btn w-full text-2xl py-8 bg-brutal-lime flex items-center justify-center gap-4 shadow-brutal">
                 BROADCAST_FEEDBACK() <Send size={32} />
              </button>
            </form>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
             <div className="w-24 h-24 bg-brutal-lime border-4 border-black rounded-full flex items-center justify-center mx-auto mb-10 shadow-brutal rotate-12">
                <CheckCircle size={48} className="text-black" />
             </div>
             <h2 className="text-5xl font-black uppercase mb-6 tracking-tighter">Transmission <br/> Successful.</h2>
             <p className="text-xl font-bold bg-black text-white p-6 rotate-1 shadow-brutal inline-block">Your feedback is now live on our network.</p>
             <button onClick={() => setSubmitted(false)} className="block mx-auto mt-12 font-black uppercase underline decoration-4 underline-offset-4 hover:bg-black hover:text-white px-4 transition-colors">Submit Another Response</button>
          </motion.div>
        )}
        
        <div className="mt-12 flex items-center justify-center gap-4 border-t-8 border-black pt-10">
           <div className="w-4 h-4 bg-brutal-lime border-2 border-black rounded-full animate-ping"></div>
           <span className="font-black text-xs text-black uppercase tracking-[0.4em]">Secure Line Active</span>
        </div>
      </motion.div>
      
      {/* Shapes decoration */}
      <div className="absolute top-1/4 right-[5%] w-32 h-32 bg-brutal-blue border-4 border-black shadow-brutal opacity-10 animate-float hidden lg:block"></div>
      <div className="absolute bottom-1/4 left-[5%] w-40 h-40 bg-brutal-pink border-4 border-black shadow-brutal opacity-10 animate-float-delayed -rotate-12 hidden lg:block"></div>
    </div>
  );
}
