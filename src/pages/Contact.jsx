import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('TRANSMISSION_COMPLETE: Message successfully encrypted and sent.');
  };

  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg relative overflow-hidden font-sans">
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block px-4 py-1 border-4 border-black bg-brutal-pink font-black uppercase text-xs tracking-widest mb-6 shadow-brutal-sm -rotate-2 text-black"
          >
            ESTABLISH CONNECTION
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black text-black leading-[0.9] uppercase tracking-tighter"
          >
            LET'S <br/>
            <span className="bg-brutal-lime px-6 border-6 border-black inline-block -rotate-1 shadow-brutal pb-6 mt-2 text-black">TALK.</span>
          </motion.h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-12 xl:col-span-7 brutal-card p-12 bg-white border-8 shadow-brutal-lg"
          >
            <h2 className="text-4xl font-black text-black mb-10 uppercase tracking-tighter border-b-8 border-black pb-6">
               PROJECT PROTOCOL
            </h2>

            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="brutal-label text-xs">Legal Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Subject Identity"
                    className="brutal-input shadow-none"
                  />
                </div>
                <div>
                  <label className="brutal-label text-xs">Comms Channel (Email)</label>
                  <input 
                    type="email" 
                    required
                    placeholder="identity@network.hub"
                    className="brutal-input shadow-none"
                  />
                </div>
              </div>

              <div>
                <label className="brutal-label text-xs">Mission Brief (Service)</label>
                <div className="relative">
                  <select className="brutal-input appearance-none bg-white shadow-none pr-12 font-black cursor-pointer">
                    <option>SaaS PLATFORM_GEN</option>
                    <option>AI_MACHINE LEARNING_NODE</option>
                    <option>BLOCKCHAIN_LEDGER_SYNC</option>
                    <option>CLOUD_INFRASTRUCTURE</option>
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-3xl font-black">↓</div>
                </div>
              </div>

              <div>
                <label className="brutal-label text-xs">Data Payload (Message)</label>
                <textarea 
                  rows="6"
                  required
                  placeholder="Describe your architectural vision and technical requirements..."
                  className="brutal-input resize-none shadow-none"
                ></textarea>
              </div>

              <button type="submit" className="brutal-btn w-full text-3xl py-10 bg-brutal-yellow flex items-center justify-center gap-6 shadow-brutal hover:bg-black hover:text-white transition-all group">
                TRANSMIT PACKET <Send size={40} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
            </form>
          </motion.div>

          {/* Sidebar Info */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-10">
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="brutal-card bg-brutal-blue p-10 border-8"
            >
              <h3 className="text-3xl font-black uppercase text-black mb-8 border-b-4 border-black pb-4">HQ COORDINATES</h3>
              <div className="space-y-8 font-black text-xl text-black">
                <div className="flex items-start gap-5">
                   <div className="w-12 h-12 bg-white border-4 border-black rounded-full flex items-center justify-center shadow-brutal-sm"><MapPin size={28} className="shrink-0" /></div>
                   <p className="uppercase leading-tight">Himalaya Hall Of Residence,<br/>BPUT, ROURKELA, 796015</p>
                </div>
                <div className="flex items-center gap-5 border-t-4 border-black/20 pt-8">
                   <div className="w-12 h-12 bg-white border-4 border-black rounded-full flex items-center justify-center shadow-brutal-sm"><Phone size={28} className="shrink-0" /></div>
                   <p>+91 1234567890</p>
                </div>
                <div className="flex items-center gap-5 border-t-4 border-black/20 pt-8">
                   <div className="w-12 h-12 bg-white border-4 border-black rounded-full flex items-center justify-center shadow-brutal-sm"><Mail size={28} className="shrink-0" /></div>
                   <p className="tracking-tight">hello@syncraxis.com</p>
                </div>
              </div>
            </motion.div>

            {/* Location Map Module */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="brutal-card bg-white p-6 shadow-brutal-lg overflow-hidden group h-[450px] border-8"
            >
               <div className="w-full h-full bg-gray-100 border-4 border-black relative overflow-hidden group-hover:scale-[1.02] transition-transform shadow-brutal-sm">
                  <iframe 
                    title="Syncraxis HQ Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.6517!2d84.9012!3d22.2530!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a201bff5c5e8b39%3A0x4ff95af1e188da91!2sHimalaya%20Hall%20of%20Residence%20(BPUT%20Boys%20Hostel)!5e0!3m2!1sen!2sin!4v1651234567890"
                    className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                  <div className="absolute top-4 left-4 brutal-badge bg-brutal-lime py-2 px-6 z-10 font-black border-4">Syncraxis HQ_COORD</div>
               </div>
            </motion.div>

            {/* Playful Element */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="brutal-card bg-brutal-purple p-12 text-center relative overflow-hidden group border-8"
            >
               <div className="absolute top-[-20px] left-[-20px] w-24 h-24 bg-white border-4 border-black rounded-full shadow-brutal-sm group-hover:scale-110 transition-transform"></div>
               <div className="relative z-10">
                 <div className="flex justify-center gap-4 mb-8">
                    <div className="w-20 h-20 bg-white border-6 border-black rounded-full flex items-center justify-center shadow-brutal-sm relative">
                       <div className="w-10 h-10 bg-black rounded-full group-hover:translate-x-1 group-hover:translate-y-1 transition-transform"></div>
                    </div>
                    <div className="w-20 h-20 bg-white border-6 border-black rounded-full flex items-center justify-center shadow-brutal-sm relative">
                       <div className="w-10 h-10 bg-black rounded-full group-hover:-translate-x-1 group-hover:translate-y-1 transition-transform"></div>
                    </div>
                 </div>
                 <h4 className="text-4xl font-black uppercase leading-none tracking-tighter text-black">OUR NODES <br/>ARE LISTENING.</h4>
               </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
