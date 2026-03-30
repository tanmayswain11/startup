import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Layers, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getData } from '../utils/dataStore';

export default function Portfolio() {
  const [data, setData] = useState(getData().portfolio);

  useEffect(() => {
    const handleUpdate = () => setData(getData().portfolio);
    window.addEventListener('ds_updated', handleUpdate);
    return () => window.removeEventListener('ds_updated', handleUpdate);
  }, []);

  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg font-sans text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10 border-b-8 border-black pb-12">
          <div className="max-w-3xl">
            <span className="brutal-badge bg-brutal-purple text-white mb-6 uppercase tracking-[0.4em] text-[10px] px-4 py-2 rotate-2 inline-block">Executions_Database</span>
            <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter">OUR <br/> ARCHIVE.</h1>
          </div>
          <p className="text-xl font-bold max-w-sm mb-4 leading-relaxed uppercase border-l-4 border-black pl-6 italic">
            Visualizing digital transformation through high-end engineering cases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {data.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="brutal-card bg-white p-12 group hover:-translate-y-2 hover:-translate-x-2 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-10 border-b-6 border-black pb-8 relative z-10">
                 <div className="w-16 h-16 bg-brutal-lime border-4 border-black rounded-2xl flex items-center justify-center shadow-brutal-sm group-hover:rotate-12 transition-transform">
                    <Globe size={32} />
                 </div>
                 <span className="brutal-badge bg-black text-white text-[10px] tracking-widest px-4 py-2 uppercase shadow-brutal-sm group-hover:bg-brutal-purple transition-colors">{project.status}</span>
              </div>

              <h2 className="text-4xl font-black uppercase mb-6 leading-none group-hover:text-brutal-blue transition-colors relative z-10">{project.title}</h2>
              <p className="text-gray-600 font-bold text-lg mb-10 leading-relaxed relative z-10">{project.desc}</p>
              
              <div className="flex items-center justify-between pt-8 border-t-8 border-black mt-auto relative z-10 bg-gray-50 -mx-12 p-12 -mb-12">
                 <div>
                    <span className="text-xs font-black uppercase text-gray-400 block tracking-widest mb-1">CLIENT_ENTITY</span>
                    <span className="text-xl font-black uppercase tracking-tighter group-hover:text-brutal-pink transition-colors">{project.client}</span>
                 </div>
                 <div className="w-12 h-12 bg-white border-4 border-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors group-hover:rotate-45 duration-500 shadow-brutal-sm"><ArrowRight size={24} /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
