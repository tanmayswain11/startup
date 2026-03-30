import { motion } from 'framer-motion';
import { LinkedinIcon, XIcon, InstagramIcon } from '../components/SocialIcons';

const team = [
  {
    name: 'Sarah Chen',
    role: 'Chief Technical Officer',
    bio: 'Former Staff Engineer at Google. Leads our core architecture and distributed systems design.',
    image: 'https://i.pravatar.cc/150?img=5',
    socials: { linkedin: '#', x: '#', instagram: '#' }
  },
  {
    name: 'Marcus Johnson',
    role: 'Lead AI Researcher',
    bio: 'PhD in Machine Learning. Pioneer in deploying optimized LLMs for edge computing.',
    image: 'https://i.pravatar.cc/150?img=11',
    socials: { linkedin: '#', x: '#', instagram: '#' }
  },
  {
    name: 'Elena Rodriguez',
    role: 'VP of Product Design',
    bio: 'Award-winning UX architect. Blends brutalist aesthetics with highly functional user flows.',
    image: 'https://i.pravatar.cc/150?img=9',
    socials: { linkedin: '#', x: '#', instagram: '#' }
  },
  {
    name: 'David Kim',
    role: 'Principal Security Engineer',
    bio: 'Cybersecurity veteran. Architected zero-trust networks for top Fortune 500 banks.',
    image: 'https://i.pravatar.cc/150?img=14',
    socials: { linkedin: '#', x: '#', instagram: '#' }
  },
  {
    name: 'Ahmed Hassan',
    role: 'Lead Blockchain Dev',
    bio: 'Expert in Solidity and Web3. Developed smart contracts managing over $100M in TVL.',
    image: 'https://i.pravatar.cc/150?img=15',
    socials: { linkedin: '#', x: '#', instagram: '#' }
  },
  {
    name: 'James O\'Connor',
    role: 'Head of Consulting',
    bio: 'Strategic thinker who aligns our deep technical capabilities with our clients’ business goals.',
    image: 'https://i.pravatar.cc/150?img=12',
    socials: { linkedin: '#', x: '#', instagram: '#' }
  }
];

export default function Team() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 bg-brutal-bg border-t-8 border-black relative overflow-hidden">
      
      {/* Decorative Border Frame */}
      <div className="absolute inset-4 border-8 border-black pointer-events-none z-0 hidden lg:block"></div>

      <div className="max-w-7xl mx-auto relative z-10 p-4 lg:p-10">
        <div className="text-center max-w-3xl mx-auto mb-20 bg-brutal-yellow border-4 border-black p-8 shadow-brutal rotate-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-black mb-6 uppercase tracking-widest -rotate-2 shadow-brutal-sm font-black"
          >
            Engineering Leadership
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-6 text-black tracking-tighter uppercase"
          >
            Meet the <br/><span className="bg-white px-2 mt-2 inline-block border-4 border-black">Masterminds</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black font-bold text-left border-l-8 border-black pl-6"
          >
            Our core team is comprised of elite software architects, designers, and engineers who have shipped globally scaled platforms.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {team.map((member, index) => {
            const colors = ['bg-brutal-blue', 'bg-brutal-pink', 'bg-brutal-yellow', 'bg-brutal-lime', 'bg-brutal-purple', 'bg-white'];
            const cardColor = colors[index % colors.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`brutal-card ${cardColor} flex flex-col items-center text-center p-8 hover:-translate-y-2 hover:-translate-x-2 transition-transform duration-300 relative group overflow-hidden border-8 shadow-brutal-lg`}
              >
                
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-black mb-6 relative z-10 shadow-brutal-sm bg-white">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                
                <h3 className="text-3xl font-black text-black mb-2 relative z-10 uppercase tracking-tighter leading-none">{member.name}</h3>
                <p className="inline-block px-3 py-1 bg-black text-white font-black text-xs mb-4 relative z-10 uppercase tracking-widest">{member.role}</p>
                
                <p className="text-black font-bold leading-relaxed mb-6 flex-1 relative z-10 opacity-80 group-hover:opacity-100 transition-opacity">
                  {member.bio}
                </p>

                <div className="flex gap-4 relative z-10 border-t-4 border-black pt-6 w-full justify-center">
                  <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white border-4 border-black shadow-brutal-sm hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">
                    <LinkedinIcon size={20} className="text-black fill-current" />
                  </a>
                  <a href={member.socials.x} target="_blank" rel="noopener noreferrer" className="p-3 bg-white border-4 border-black shadow-brutal-sm hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">
                    <XIcon size={20} className="text-black fill-current" />
                  </a>
                  <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-white border-4 border-black shadow-brutal-sm hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">
                    <InstagramIcon size={20} className="text-black fill-current" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>
        
        {/* Join Us CTA */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-black text-white p-12 lg:p-20 text-center relative overflow-hidden brutal-card border-8 border-white shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brutal-purple blur-[100px] opacity-20 rounded-full"></div>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 relative z-10 text-white leading-none tracking-tighter">We're scaling <br/> the frontier.</h2>
          <p className="text-gray-300 font-black text-xl max-w-2xl mx-auto mb-12 relative z-10 uppercase tracking-tighter italic leading-relaxed px-4 opacity-70">Join our team of elite engineers building highly complex digital solutions around the world.</p>
          <button className="brutal-btn bg-brutal-pink text-black py-4 px-10 text-xl border-white shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-y-[6px] hover:translate-x-[6px] shadow-white">
            View Open Positions
          </button>
        </motion.div>
      </div>
    </div>
  );
}
