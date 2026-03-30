import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Star, Users, Globe, BrainCircuit, MonitorSmartphone, Cpu, Shield, Server, Layers, MessageSquare, Terminal, Quote, CheckCircle2, DollarSign, Activity, GitBranch, Zap, Layers as LayersIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getData } from '../utils/dataStore';

const ConnectionLine = ({ progress }) => {
  // Spaced-out S-Curve Path with consistent 400px vertical gaps to prevent overlap
  const path = "M 500 100 C 500 300, 150 300, 150 500 C 150 700, 850 700, 850 900 C 850 1100, 150 1100, 150 1300 C 150 1500, 850 1500, 850 1700 C 850 1900, 500 1900, 500 2100";
  
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible" viewBox="0 0 1000 2200">
       <path d={path} fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="16" strokeLinecap="round" strokeDasharray="25 25" />
       <motion.path 
         d={path} 
         fill="none" 
         stroke="#a3e635" 
         strokeWidth="16" 
         strokeLinecap="round"
         strokeLinejoin="round"
         style={{ pathLength: progress }}
       />
       <motion.circle r="12" fill="#a3e635" stroke="black" strokeWidth="4">
          <animateMotion 
            dur="10s" 
            repeatCount="indefinite" 
            path={path} 
          />
       </motion.circle>
    </svg>
  );
};

export default function Home() {
  const [db, setDb] = useState(getData());
  const mapSectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: mapSectionRef,
    offset: ["start center", "end end"]
  });

  const pathProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleUpdate = () => setDb(getData());
    window.addEventListener('ds_updated', handleUpdate);
    return () => window.removeEventListener('ds_updated', handleUpdate);
  }, []);

  const executionSteps = [
    { id: 'start', title: 'DISCOVERY_INIT', desc: 'Analyzing architectural gaps and mission parameters.', icon: <BrainCircuit size={40} />, color: 'bg-brutal-blue', x: '500px', y: '100px' },
    { id: 'arch', title: 'LOGIC_MAPPING', desc: 'Crafting the technical blueprint and system nodes.', icon: <GitBranch size={40} />, color: 'bg-brutal-pink', x: '150px', y: '500px' },
    { id: 'eng', title: 'CORE_ENGINEERING', desc: 'Persistent development of high-performance modules.', icon: <Terminal size={40} />, color: 'bg-brutal-lime', x: '850px', y: '900px' },
    { id: 'ship', title: 'DEPLOYMENT_SYNC', desc: 'Zero-downtime transmission to production clusters.', icon: <Zap size={40} />, color: 'bg-brutal-purple', x: '150px', y: '1300px' },
    { id: 'scale', title: 'SCALE_ITERATION', desc: 'Post-launch optimization and architectural scaling.', icon: <Activity size={40} />, color: 'bg-brutal-yellow', x: '850px', y: '1700px' },
    { id: 'final', title: 'MISSION_COMPLETE', desc: 'Deployment verified. Systems fully operational.', icon: <CheckCircle2 size={40} />, color: 'bg-white', x: '500px', y: '2100px' }
  ];

  return (
    <div className="bg-brutal-bg font-sans overflow-hidden text-black transition-colors duration-500 min-h-screen">
      
      {/* Hero Section */}
      <section className="pt-64 pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
         <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl">
            <div className="brutal-badge bg-brutal-pink text-black px-4 py-1 mb-10 rotate-2 font-black shadow-brutal text-xs tracking-widest">
              ST_DATA_SYNC_PROTOCOL
            </div>
            <h1 className="text-7xl md:text-[8rem] lg:text-[10rem] font-black leading-[0.85] uppercase tracking-tighter mb-12 text-black">
              BEYOND <br/>
              <span className="bg-brutal-lime px-8 py-2 inline-block border-8 border-black origin-bottom-left -rotate-1 mt-4 shadow-brutal pb-8 text-black">DIGITAL</span> <br/>
              LIMITS.
            </h1>
            <p className="text-lg md:text-xl font-bold max-w-2xl mx-auto mb-16 text-black/70 leading-relaxed border-b-4 border-black pb-10 uppercase tracking-tight">
              Architecting elite SaaS platforms, technical AI nodes, and mission-critical infrastructures.
            </p>
            
            <div className="flex flex-wrap justify-center gap-8">
               <Link to="/contact" className="brutal-btn text-xl px-14 py-7 bg-brutal-yellow uppercase shadow-brutal-lg font-black tracking-widest">START_PROJECT()</Link>
               <Link to="/portfolio" className="brutal-btn bg-white text-xl px-14 py-7 border-black shadow-brutal-lg font-black tracking-widest">VIEW_DATABASE()</Link>
            </div>
         </motion.div>
      </section>

      {/* HOW WE EXECUTE (SPACIOUS SNAKE MAP - NO OVERLAP) */}
      <section ref={mapSectionRef} className="py-48 bg-white border-y-8 border-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-32 relative z-10 text-center">
           <span className="brutal-badge bg-brutal-blue text-white mb-6 uppercase tracking-[0.4em] px-3 py-1 font-black shadow-brutal text-xs rotate-1">Protocol_Trajectory</span>
           <h2 className="text-6xl md:text-[7.5rem] font-black uppercase text-black leading-none mb-4 tracking-tighter">SUCCESSIVE <br/> <span className="bg-brutal-yellow px-8 border-6 border-black inline-block -rotate-1 shadow-brutal pb-6 text-black mt-2">EXECUTION</span></h2>
           <p className="text-xs font-black uppercase opacity-30 tracking-[0.5em] mt-12 italic">Serial Operational Control Process</p>
        </div>

        {/* Height increased to h-[2200px] to provide massive spacing between nodes */}
        <div className="relative h-[2200px] max-w-6xl mx-auto px-6 hidden lg:block border-[12px] border-black/5 bg-gray-50/10 rounded-[80px] p-24 shadow-inner">
           <ConnectionLine progress={pathProgress} />

           {executionSteps.map((step, i) => (
             <motion.div
               key={step.id}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.15 }}
               className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
               style={{ left: step.x, top: step.y }}
             >
                <div className={`brutal-card ${step.color} p-10 min-w-[380px] max-w-[380px] border-[10px] shadow-brutal-lg group hover:scale-[1.05] transition-all duration-300`}>
                   <div className="flex justify-between items-start mb-8">
                      <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center shadow-brutal rotate-3 group-hover:rotate-0 transition-transform">
                        {step.icon}
                      </div>
                      <span className="font-black text-black/10 text-6xl italic">0{i+1}</span>
                   </div>
                   <h3 className="text-2xl font-black uppercase mb-4 leading-none italic border-b-4 border-black/10 pb-4">{step.title}</h3>
                   <p className="font-bold text-[13px] leading-snug uppercase text-black/60 pt-2 tracking-tight">
                      {step.desc}
                   </p>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Mobile View */}
        <div className="lg:hidden space-y-16 px-6 relative z-10">
           {executionSteps.map((step, i) => (
             <div key={step.id} className={`brutal-card ${step.color} p-10 border-8 shadow-brutal`}>
                <div className="flex justify-between items-center mb-8 text-2xl font-black">
                   <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center shadow-brutal">
                      {step.icon}
                   </div>
                   <span className="font-black text-black/30 text-4xl">0{i+1}</span>
                </div>
                <h3 className="text-3xl font-black uppercase mb-2 leading-none">{step.title}</h3>
                <p className="font-bold text-sm uppercase leading-tight text-black/70">{step.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* METRICS & CLIENTS */}
      <section className="py-32 px-6 bg-brutal-bg border-b-8 border-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
           {[...db.metrics, ...db.clients].slice(0, 4).map((stat, i) => (
             <div key={i} className={`brutal-card ${['bg-brutal-blue', 'bg-brutal-yellow', 'bg-brutal-pink', 'bg-brutal-purple'][i % 4]} p-12 text-center group hover:-translate-y-2 transition-transform border-[10px]`}>
                <span className="block text-7xl font-black mb-3 leading-none text-black tracking-tighter">{stat.value}{stat.unit === '%' ? '%' : ''}</span>
                <span className="block text-xs font-black uppercase tracking-[0.2em] bg-white text-black border-2 border-black inline-block px-4 py-1 mt-2 shadow-brutal group-hover:bg-black group-hover:text-white transition-colors">{stat.title}</span>
             </div>
           ))}
        </div>
      </section>

      {/* PARTNERS */}
      {db.partners.length > 0 && (
        <section className="py-20 bg-white overflow-hidden border-b-8 border-black">
          <div className="flex flex-nowrap overflow-hidden">
            <div className="flex animate-marquee items-center gap-24 whitespace-nowrap min-w-max py-10 translate-z-0">
               {[...Array(8)].map((_, j) => (
                <div key={j} className="flex gap-24 items-center">
                  {db.partners.map((p, i) => (
                    <img key={i} src={p.logoUrl} alt={p.name} className="h-12 md:h-14 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
                  ))}
                </div>
               ))}
            </div>
          </div>
        </section>
      )}

      {/* FEEDBACK */}
      <section className="py-48 px-6 bg-white relative">
        <div className="text-center mb-32">
          <span className="brutal-badge bg-brutal-purple text-white px-4 py-1 mb-6 rotate-2 inline-block font-black uppercase shadow-brutal-sm text-xs tracking-widest">PROTOCOL_ECHOES</span>
          <h2 className="text-6xl md:text-[9rem] font-black uppercase tracking-tighter text-black leading-[0.8] tracking-tighter">CLIENT <br/> <span className="text-brutal-pink italic drop-shadow-[4px_4px_0px_#000]">ECHO.</span></h2>
        </div>

        <div className="flex flex-nowrap overflow-hidden py-12 -mx-4">
           {db.feedback.length > 0 ? (
           <div className="flex animate-marquee items-center gap-12 whitespace-nowrap min-w-max px-12 pb-12 hover:pause">
              {[...Array(6)].map((_, j) => (
                <div key={j} className="flex gap-12 items-center">
                  {db.feedback.map((t, i) => (
                    <div key={i} className="brutal-card bg-white p-12 w-[520px] whitespace-normal group hover:-translate-y-4 transition-transform border-[10px] shadow-brutal-lg">
                       <Quote className="text-brutal-lime mb-8" size={64} />
                       <p className="text-2xl font-black italic mb-10 leading-relaxed text-black/80 font-sans tracking-tight">"{t.content}"</p>
                       <div className="flex items-center justify-between border-t-6 border-black/10 pt-8">
                          <div>
                            <h4 className="font-black uppercase text-xl text-black">{t.name}</h4>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.role}</p>
                          </div>
                          <div className="w-16 h-16 bg-brutal-blue border-4 border-black rounded-full flex items-center justify-center shadow-brutal"><Users size={32} className="text-black" /></div>
                       </div>
                    </div>
                  ))}
                </div>
              ))}
           </div>
           ) : (
             <div className="w-full text-center py-40 px-6">
                <p className="text-3xl font-black uppercase opacity-10 italic tracking-widest">Awaiting system input.</p>
             </div>
           )}
        </div>
      </section>

      {/* PRICING */}
      <section className="py-32 px-6 bg-brutal-lime border-y-8 border-black relative overflow-hidden flex items-center justify-center">
        <div className="max-w-5xl w-full brutal-card bg-white p-14 md:p-24 text-center relative z-10 shadow-brutal-lg border-[12px]">
           <div className="w-24 h-24 bg-brutal-yellow border-6 border-black rounded-full flex items-center justify-center mx-auto mb-12 shadow-brutal -rotate-12">
              <DollarSign size={48} className="text-black" />
           </div>
           <h2 className="text-5xl md:text-[8rem] font-black uppercase mb-10 leading-none text-black tracking-tighter text-center leading-tight">SUCCESSIVE <br/> INVESTMENT.</h2>
           <div className="bg-black text-white p-8 rotate-1 mb-12 shadow-brutal border-6 border-white inline-flex items-center justify-center text-center">
              <p className="text-2xl md:text-3xl font-black uppercase tracking-[0.2em] leading-none">pricing depends on after conversation with client</p>
           </div>
           <p className="text-lg font-black text-black/60 mb-12 max-w-2xl mx-auto leading-relaxed border-x-8 border-black px-12 italic uppercase">Every engineered mission is specifically priced for technical requirements.</p>
           <Link to="/contact" className="brutal-btn bg-brutal-pink text-black text-3xl py-10 px-24 shadow-brutal-lg block md:inline-block font-black tracking-widest">INIT_TRANSMISSION()</Link>
        </div>
      </section>
    </div>
  );
}
