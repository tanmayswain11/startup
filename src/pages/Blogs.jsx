import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, User, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getData } from '../utils/dataStore';

export default function Blogs() {
  const [data, setData] = useState(getData().blogs);

  useEffect(() => {
    const handleUpdate = () => setData(getData().blogs);
    window.addEventListener('ds_updated', handleUpdate);
    return () => window.removeEventListener('ds_updated', handleUpdate);
  }, []);

  return (
    <div className="min-h-screen pt-40 pb-24 px-4 bg-brutal-bg font-sans text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10 border-b-8 border-black pb-12">
          <div className="max-w-3xl">
            <span className="brutal-badge bg-brutal-yellow text-black mb-6 uppercase tracking-[0.4em] text-[10px] px-4 py-2 rotate-2 inline-block">Transmission_Log</span>
            <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter">TECH <br/> CHRONICLES.</h1>
          </div>
          <p className="text-xl font-bold max-w-sm mb-4 leading-relaxed uppercase border-l-4 border-black pl-6 italic">Engineering insights for the modern digital architect.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {data.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="brutal-card bg-white p-12 group hover:bg-black hover:text-white transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-10 border-b-6 border-black pb-8 relative z-10">
                 <div className="w-16 h-16 bg-brutal-purple border-4 border-black rounded-2xl flex items-center justify-center shadow-brutal-sm group-hover:bg-white group-hover:text-black transition-colors group-hover:rotate-12 duration-500">
                    <BookOpen size={32} />
                 </div>
                 <div className="flex gap-4">
                    <span className="brutal-badge bg-brutal-pink text-black text-[10px] tracking-widest px-4 py-2 uppercase shadow-brutal-sm group-hover:bg-brutal-lime transition-colors">v.2026</span>
                 </div>
              </div>

              <h2 className="text-4xl font-black uppercase mb-6 leading-none tracking-tighter group-hover:text-brutal-lime transition-colors relative z-10">{blog.title}</h2>
              <p className="font-bold text-lg mb-10 leading-relaxed relative z-10 opacity-70 group-hover:opacity-100 transition-opacity">{blog.desc}</p>
              
              <div className="flex items-center justify-between pt-8 border-t-8 border-black mt-auto relative z-10 -mx-12 p-12 -mb-12 bg-gray-50 group-hover:bg-white/10 group-hover:border-white transition-colors">
                 <div>
                    <span className="text-xs font-black uppercase text-gray-400 block tracking-widest mb-1 group-hover:text-gray-300">AUTHORID_INIT</span>
                    <span className="text-xl font-black uppercase tracking-tighter group-hover:text-brutal-yellow transition-colors">{blog.author}</span>
                 </div>
                 <div className="flex items-center gap-10">
                    <div className="text-xs font-black uppercase tracking-widest opacity-40 group-hover:opacity-100">{blog.date}</div>
                    <div className="w-12 h-12 bg-white border-4 border-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:border-white group-hover:text-white transition-all duration-500 shadow-brutal-sm"><ArrowRight size={24} /></div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
