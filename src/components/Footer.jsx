import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin,} from 'lucide-react';
import { XIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="bg-white border-t-8 border-black pt-16 pb-8 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-brutal-lime border-4 border-black flex items-center justify-center -rotate-3 shadow-brutal-sm rounded-lg">
                <span className="text-black font-black text-2xl">S</span>
              </div>
              <span className="text-2xl font-black uppercase text-black tracking-tighter">
                Syncraxis
              </span>
            </Link>
            <p className="text-black font-bold mb-6 max-w-sm border-l-4 border-brutal-pink pl-4 leading-relaxed">
              We engineer scalable enterprise software, robust SaaS products, and intelligent ML architectures. 
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-brutal-blue border-4 border-black rounded-full flex items-center justify-center hover:translate-x-1 hover:translate-y-1 shadow-brutal-sm hover:shadow-none transition-all">
                <XIcon size={20} className="text-black fill-current" />
              </a>
              <a href="#" className="w-12 h-12 bg-brutal-pink border-4 border-black rounded-full flex items-center justify-center hover:translate-x-1 hover:translate-y-1 shadow-brutal-sm hover:shadow-none transition-all">
                <InstagramIcon size={20} className="text-black fill-current" />
              </a>
              <a href="#" className="w-12 h-12 bg-brutal-purple border-4 border-black rounded-full flex items-center justify-center hover:translate-x-1 hover:translate-y-1 shadow-brutal-sm hover:shadow-none transition-all">
                <LinkedinIcon size={20} className="text-black fill-current" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-black text-black uppercase tracking-widest bg-brutal-yellow inline-block px-2 py-1 border-2 border-black mb-6 shadow-brutal-sm">Expertise</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-lime transition-all flex items-center gap-2"><ArrowRight size={16} /> SaaS Platform (App, Web)</Link></li>
              <li><Link to="/services" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-lime transition-all flex items-center gap-2"><ArrowRight size={16} /> AI Product Development</Link></li>
              <li><Link to="/services" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-lime transition-all flex items-center gap-2"><ArrowRight size={16} /> IoT Projects</Link></li>
              <li><Link to="/services" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-lime transition-all flex items-center gap-2"><ArrowRight size={16} /> Blockchain Platforms</Link></li>
              <li><Link to="/services" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-lime transition-all flex items-center gap-2"><ArrowRight size={16} /> Cloud & DevOps</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-black uppercase tracking-widest bg-brutal-purple inline-block px-2 py-1 border-2 border-black mb-6 shadow-brutal-sm">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/team" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-pink transition-all flex items-center gap-2"><ArrowRight size={16} /> Our Team</Link></li>
              <li><Link to="/r-and-d" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-pink transition-all flex items-center gap-2"><ArrowRight size={16} /> R&D</Link></li>
              <li><Link to="/blogs" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-pink transition-all flex items-center gap-2"><ArrowRight size={16} /> Tech Blogs</Link></li>
              <li><Link to="/portfolio" className="text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-brutal-pink transition-all flex items-center gap-2"><ArrowRight size={16} /> Portfolio</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-black uppercase tracking-widest bg-brutal-pink inline-block px-2 py-1 border-2 border-black mb-6 shadow-brutal-sm">Contact Us</h3>
            <ul className="space-y-4 font-bold text-black border-4 border-black p-5 bg-brutal-bg shadow-brutal">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0" />
                <span className="text-black text-sm uppercase max-w-[200px]">Himalaya Hall Of Residence, BPUT, ROURKELA, 796015</span>
              </li>
              <li className="flex items-center gap-3 border-t-2 border-black pt-3">
                <Phone size={18} className="shrink-0" />
                <span className="text-black text-sm uppercase">+91 1234567890</span>
              </li>
              <li className="flex items-center gap-3 border-t-2 border-black pt-3">
                <Mail size={18} className="shrink-0" />
                <span className="text-black text-sm">hello@syncraxis.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t-4 border-black pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-black font-black uppercase text-xs opacity-60 tracking-widest">
            © {new Date().getFullYear()} Syncraxis. All execution rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 border-none outline-none">
            <Link to="/admin/login" className="font-black text-xs text-black uppercase underline decoration-2 underline-offset-4 hover:bg-black hover:text-white transition-colors px-2">Admin Access</Link>
            <Link to="/privacy-policy" className="font-bold text-xs text-black uppercase underline decoration-2 hover:bg-black hover:text-white transition-colors px-2">Privacy Policy</Link>
            <Link to="/terms-of-service" className="font-bold text-xs text-black uppercase underline decoration-2 hover:bg-black hover:text-white transition-colors px-2">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
