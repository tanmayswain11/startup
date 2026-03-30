import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Shield, Zap, Target, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getData } from '../utils/dataStore';

export default function RnD() {
  const [data, setData] = useState(getData().rnd);

  useEffect(() => {
    const handleUpdate = () => setData(getData().rnd);
    window.addEventListener('ds_updated', handleUpdate);
    return () => window.removeEventListener('ds_updated', handleUpdate);
  }, []);

  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg font-sans text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10 border-b-8 border-black pb-12">
          <div className="max-w-2xl">
            <div className="brutal-pill mb-6 bg-brutal-pink px-3 py-1 text-black font-black uppercase tracking-widest text-xs">Innovation_Lab_01</div>
            <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter">R&D <br/> PROTOCOLS.</h1>
          </div>
          <p className="text-xl font-bold max-w-sm mb-4 leading-relaxed italic border-l-4 border-black pl-6">
            We operate on the bleeding edge of algorithmic efficiency and architectural scaling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {data.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="brutal-card bg-white p-12 group hover:-translate-y-2 hover:-translate-x-2 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brutal-lime/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brutal-lime/30 transition-colors"></div>
              
              <div className="flex justify-between items-start mb-10 border-b-6 border-black pb-8 relative z-10">
                 <div className="w-16 h-16 bg-brutal-yellow border-4 border-black rounded-2xl flex items-center justify-center shadow-brutal-sm group-hover:rotate-12 transition-transform">
                    <Zap size={32} />
                 </div>
                 <span className="brutal-badge bg-black text-white text-[10px] tracking-widest px-4 py-2 uppercase">{lab.category}</span>
              </div>

              <h2 className="text-4xl font-black uppercase mb-6 leading-none group-hover:text-brutal-purple transition-colors relative z-10">{lab.title}</h2>
              <p className="text-gray-600 font-bold text-lg mb-10 leading-relaxed relative z-10">{lab.desc}</p>
              
              <div className="flex items-center justify-between pt-8 border-t-8 border-black mt-auto relative z-10">
                 <div className="text-xs font-black uppercase tracking-widest opacity-40">PROTOCOL_ACTIVE_{lab.date}</div>
                 <div className="w-12 h-12 bg-white border-4 border-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors"><ExternalLink size={20} /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
